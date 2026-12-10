USE Furniture

SELECT * INTO ЗаказыProcTest FROM Заказы

GO
-- 1. Процедура для обновления статуса заказа 			
--    ('Новый', 'Обработка', 'Доставлен', 'Отменен')
CREATE OR ALTER PROC ОбновитьСтатусЗаказа
	@orderCode INT, 
	@deliveredOrCenceled bit = 1 -- доставлен
	AS
	BEGIN
	    DECLARE @orderStatus NVARCHAR(16) = (SELECT CтатусЗаказа FROM ЗаказыProcTest WHERE КодЗаказа = @orderCode)
		IF(@orderStatus IS NULL)
		BEGIN
			PRINT('Нет заказа с таким кодом!')
			RETURN
		END
		IF(@orderStatus = 'Новый')
		BEGIN
			UPDATE ЗаказыProcTest SET CтатусЗаказа = 'Обработка' WHERE КодЗаказа = @orderCode
			PRINT('Статус заказа обновлен: Новый --> Обработка')
			RETURN
		END
		IF(@orderStatus = 'Обработка' AND @deliveredOrCenceled = 1)
		BEGIN
			UPDATE ЗаказыProcTest SET CтатусЗаказа = 'Доставлен' WHERE КодЗаказа = @orderCode
			PRINT('Статус заказа обновлен: Обработка --> Доставлен')
			RETURN
		END
		IF(@orderStatus = 'Обработка' AND @deliveredOrCenceled = 0)
		BEGIN
			UPDATE ЗаказыProcTest SET CтатусЗаказа = 'Отменен' WHERE КодЗаказа = @orderCode
			PRINT('Статус заказа обновлен: Обработка --> Отменен')
			RETURN
		END
		PRINT('Заказ уже ' + @orderStatus)
		END
GO

SELECT * FROM ЗаказыProcTest

DECLARE @orderCode INT = (SELECT MIN(КодЗаказа) FROM ЗаказыProcTest)
DECLARE @maxOrderCode INT = (SELECT MAX(КодЗаказа) FROM ЗаказыProcTest)
-- ПРОВЕРКА обновления статуса заказа
WHILE(@orderCode <= @maxOrderCode)
BEGIN
	EXEC ОбновитьСтатусЗаказа @orderCode
	SET @orderCode = @orderCode+1
END

DROP TABLE ЗаказыProcTest
-- 2. Процедура для обновления данных о наличии мебели по данным о движении от начала ведения учёта
GO
CREATE OR ALTER PROC ПересчитатьОстатокМебели 
		@furnitureCode INT
	AS
	BEGIN
    IF(@furnitureCode NOT IN (SELECT КодМебели FROM Мебель))
	BEGIN
		PRINT('Мебели с таким кодом нет в каталоге!')
		RETURN
	END
	DECLARE @arrival INT = ISNULL((SELECT SUM(Количество) FROM ДвижениеМебели WHERE ТипДвижения = 'Поступление' AND КодМебели = @furnitureCode), 0)
	DECLARE @sending INT = ISNULL((SELECT SUM(Количество) FROM ДвижениеМебели WHERE ТипДвижения = 'Продажа' AND КодМебели = @furnitureCode), 0)
	DECLARE @quantity INT = @arrival - @sending
	IF(@quantity < 0)
	BEGIN
		SET @quantity = 0
	END
	UPDATE Мебель SET ВНаличии = @quantity WHERE КодМебели = @furnitureCode
	DECLARE @furniture NVARCHAR(64) = (SELECT Название FROM Мебель WHERE КодМебели = @furnitureCode)
	PRINT('Данные о ' + @furniture + ' обновлены: в наличии ' + CAST(@quantity AS NVARCHAR(8)))
	END
GO

SELECT * FROM Мебель

DECLARE @furnitureCode INT = (SELECT MIN(КодМебели) FROM Мебель)
DECLARE @maxFurnitureCode INT = (SELECT MAX(КодМебели) FROM Мебель)

-- ПРОВЕРКА пересчёта остатков
WHILE(@furnitureCode <= @maxFurnitureCode)
BEGIN
	EXEC ПересчитатьОстатокМебели @furnitureCode
	SET @furnitureCode = @furnitureCode+1
END

SELECT * FROM Мебель