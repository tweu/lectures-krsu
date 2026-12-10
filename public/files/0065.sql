USE Furniture

GO
-- Функция для подсчёта общей стоимости заказа по коду (скалярная)
CREATE OR ALTER FUNCTION ПолнаяСуммаЗаказа
(
    @orderID INT
)
RETURNS REAL
AS
BEGIN
    DECLARE @total REAL;
    
    SELECT @total = SUM(Количество * ЦенаПродажи * (1 - ISNULL(Скидка, 0)))
    FROM ДвижениеМебели
    WHERE КодЗаказа = @orderID AND ТипДвижения = 'Продажа';
    RETURN ISNULL(@total, 0);
END
GO

-- Функция для вывода данных о мебели, остаток которой ниже заданного порога 
CREATE OR ALTER FUNCTION ОстатокМебелиНижеЗаданногоПорога
(
    @minQty INT
)
RETURNS TABLE
AS
RETURN
(
    SELECT 
        M.КодМебели,
        M.Название,
        M.Цвет,
        (SELECT ISNULL(SUM(CASE WHEN ТипДвижения = N'Поступление' THEN Количество ELSE -Количество END), 0)
         FROM ДвижениеМебели 
         WHERE КодМебели = M.КодМебели) AS ТекущийОстаток
    FROM Мебель M
    WHERE (SELECT ISNULL(SUM(CASE WHEN ТипДвижения = N'Поступление' THEN Количество ELSE -Количество END), 0)
           FROM ДвижениеМебели 
           WHERE КодМебели = M.КодМебели) < @minQty
);
GO

-- Функция для вывода статистики по категориям (multi-statement)
GO
CREATE OR ALTER FUNCTION СтатистикаПоМебели(@startDate DATE, @endDate DATE)
RETURNS @ReportTable TABLE 
(
    НазваниеКатегории NVARCHAR(64),
    НазваниеМебели NVARCHAR(64),
    ВсегоПоступленийКол INT,
    СуммаЗакупок REAL,
    ВсегоПродажКол INT,
    СуммаПродаж REAL,
    ЧистаяПрибыль REAL
)
AS
BEGIN
    INSERT INTO @ReportTable
    SELECT 
        K.НазваниеКатегории,
        M.Название,
        
        -- Поступления
        SUM(CASE WHEN DM.ТипДвижения = 'Поступление' THEN DM.Количество ELSE 0 END) AS ВсегоПоступленийКол,
        SUM(CASE WHEN DM.ТипДвижения = 'Поступление' THEN ISNULL(DM.ЦенаЗакупки * DM.Количество, 0) ELSE 0 END) AS СуммаЗакупок,
        
        -- Продажи
        SUM(CASE WHEN DM.ТипДвижения = 'Продажа' THEN DM.Количество ELSE 0 END) AS ВсегоПродажКол,
        SUM(CASE WHEN DM.ТипДвижения = 'Продажа' THEN ISNULL(DM.ЦенаПродажи * DM.Количество * (1 - ISNULL(DM.Скидка, 0)), 0) ELSE 0 END) AS СуммаПродаж,
        
        -- Прибыль (Выручка - Закупки)
        SUM(CASE WHEN DM.ТипДвижения = 'Продажа' THEN ISNULL(DM.ЦенаПродажи * DM.Количество * (1 - ISNULL(DM.Скидка, 0)), 0) ELSE 0 END) - 
        SUM(CASE WHEN DM.ТипДвижения = 'Поступление' THEN ISNULL(DM.ЦенаЗакупки * DM.Количество, 0) ELSE 0 END) AS ЧистаяПрибыль
        
        FROM КатегорииМебели K
    JOIN Мебель M ON K.КодКатегории = M.КодКатегории
    LEFT JOIN ДвижениеМебели DM ON M.КодМебели = DM.КодМебели
    WHERE (DM.ДатаДвижения BETWEEN @startDate AND @endDate OR DM.ДатаДвижения IS NULL)
    GROUP BY ROLLUP(K.НазваниеКатегории, M.Название)
    -- Проверка: сумма поступлений И сумма продаж не должны быть равны нулю одновременно
    HAVING SUM(CASE WHEN DM.ТипДвижения = 'Поступление' THEN DM.Количество ELSE 0 END) > 0 
        OR SUM(CASE WHEN DM.ТипДвижения = 'Продажа' THEN DM.Количество ELSE 0 END) > 0

    RETURN;
END
GO

-- 1. Использование скалярной функции в списке заказов
SELECT 
    КодЗаказа, 
    ДатаЗаказа, 
    dbo.ПолнаяСуммаЗаказа(КодЗаказа) AS ИтоговаяСумма
FROM Заказы;

-- 2. Использование встроенной функции для поиска дефицита
SELECT * FROM dbo.ОстатокМебелиНижеЗаданногоПорога(5);

-- 3. Вызов сложной аналитической функции
SELECT * FROM dbo.СтатистикаПоМебели('2025-10-01', '2025-10-31')
