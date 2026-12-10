USE Furniture

GO
--Триггер, который обновляет данные о наличии мебели, при поступлении/продаже в ДвиженииМебели
CREATE OR ALTER TRIGGER ДвижениеМебели_ОбновитьОстатки
ON ДвижениеМебели
AFTER INSERT, UPDATE, DELETE
AS
BEGIN
    -- Учитываем вставленные/измененные записи (прибавляем приход, вычитаем расход)
    IF EXISTS (SELECT * FROM inserted)
    BEGIN
        UPDATE M
        SET M.ВНаличии = M.ВНаличии + (
            CASE 
                WHEN i.ТипДвижения = 'Поступление' THEN i.Количество 
                WHEN i.ТипДвижения = 'Продажа' THEN -i.Количество 
                ELSE 0 
            END
        )
        FROM Мебель M
        INNER JOIN inserted i ON M.КодМебели = i.КодМебели;
    END

    -- Учитываем удаленные записи (инвертируем логику: удаление прихода уменьшает остаток)
    IF EXISTS (SELECT * FROM deleted)
    BEGIN
        UPDATE M
        SET M.ВНаличии = M.ВНаличии - (
            CASE 
                WHEN d.ТипДвижения = 'Поступление' THEN d.Количество 
                WHEN d.ТипДвижения = 'Продажа' THEN -d.Количество 
                ELSE 0 
            END
        )
        FROM Мебель M
        INNER JOIN deleted d ON d.КодМебели = M.КодМебели;
    END
END
GO

GO
CREATE OR ALTER TRIGGER TR_Заказы_StatusSync
ON Заказы
AFTER UPDATE
AS
BEGIN
    -- Если статус изменился на 'Отменен'
    IF EXISTS (SELECT * FROM inserted i JOIN deleted d ON i.КодЗаказа = d.КодЗаказа 
               WHERE i.CтатусЗаказа = 'Отменен' AND d.CтатусЗаказа <> 'Отменен')
    BEGIN
        -- Удаляем записи о продажах для этого заказа
        DELETE FROM ДвижениеМебели 
        WHERE КодЗаказа IN (SELECT КодЗаказа FROM inserted WHERE CтатусЗаказа = 'Отменен');
        PRINT 'Заказ отменен: записи о продаже удалены, товар возвращен на склад.';
    END
END
GO


-- 1. Меняем статус Заказа 9 на 'Отменен'
UPDATE Заказы SET CтатусЗаказа = N'Отменен' WHERE КодЗаказа = 9;
-- 2. Проверяем: 
--    Запись в ДвижениеМебели для КодаЗаказа 9 должна исчезнуть
SELECT * FROM ДвижениеМебели WHERE КодЗаказа = 9;