use four
--1 часть
--a) Создать пакет, реализующий следующие действия:
go
-- Проверить существование таблицы Сырье_1
-- b)Если такая таблица существует, удалить ее из базы данных
drop table if exists Сырье_1

-- c)Создать копию таблицы Сырье под именем Сырье_1
select * into Сырье_1
from Сырье

-- d)Вывести данные таблицы Сырье_1, относящиеся к типам сырья Посуда и Прочие
select НаимСырья as Сырье,
	   НаимТипаСырья as Тип
from Сырье_1
inner join Типы_сырья on Типы_сырья.КодТипаСырья = Сырье_1.КодТипаСырья
where НаимТипаСырья = 'Посуда' or НаимТипаСырья = 'Прочие'

--e) Изменить в таблице  «Сырье_1» тип сырья Посуда на тип сырья  Прочие
DECLARE @TypeID int, @SecondTypeID int;
SELECT 
    @TypeID =
        (SELECT КодТипаСырья from Типы_сырья where НаимТипаСырья = 'Прочие'),
    @SecondTypeID =
        (SELECT КодТипаСырья from Типы_сырья where НаимТипаСырья = 'Посуда');
update Сырье_1 
--SET используется для присвоения значения переменной.
	set КодТипаСырья = @TypeID
	where КодТипаСырья = @SecondTypeID

--f) Вывести данные таблицы Сырье_1, относящиеся к типам сырья Посуда и Прочие
select НаимСырья as Сырье,
	   НаимТипаСырья as Тип
from Сырье_1 
inner join Типы_сырья on Типы_сырья.КодТипаСырья = Сырье_1.КодТипаСырья
where НаимТипаСырья = 'Посуда' or НаимТипаСырья = 'Прочие'
go 

--2 часть
--a) Создать пакет, реализующий следующие действия:
go
-- Проверить существование таблицы Сырье_1
-- b)Если такая таблица существует, удалить ее из базы данных
drop table if exists Сырье_1

-- c)Создать копию таблицы Сырье под именем Сырье_1
select * into Сырье_1
from Сырье


-- d) Средние цены продуктов и напитков

DECLARE @ProductsAvgPrice DECIMAL(10,2);
DECLARE @DrinksAvgPrice DECIMAL(10,2);
DECLARE @Steps INT;

SET @Steps = 0;

-- Средняя цена продуктов
SELECT @ProductsAvgPrice = AVG(ЦенаСырья)
FROM Сырье_1
WHERE КодТипаСырья = (
    SELECT КодТипаСырья FROM Типы_сырья WHERE НаимТипаСырья = 'Продукты'
);

-- Средняя цена напитков
SELECT @DrinksAvgPrice = AVG(ЦенаСырья)
FROM Сырье_1
WHERE КодТипаСырья = (
    SELECT КодТипаСырья FROM Типы_сырья WHERE НаимТипаСырья = 'Напитки'
);

--исходные средние цены
SELECT @ProductsAvgPrice AS СредняяЦенаПродуктов,
       @DrinksAvgPrice AS СредняяЦенаНапитков;


-- e) ЦИКЛ уменьшения цен на 20%, пока условие не выполнено
-- Если продукты дороже напитков
IF @ProductsAvgPrice > @DrinksAvgPrice
BEGIN
    WHILE @ProductsAvgPrice > @DrinksAvgPrice
    BEGIN
        UPDATE Сырье_1
        SET ЦенаСырья = ЦенаСырья * 0.8
        WHERE КодТипаСырья = (
            SELECT КодТипаСырья FROM Типы_сырья WHERE НаимТипаСырья = 'Продукты'
        );
        -- пересчёт средней цены
        SELECT @ProductsAvgPrice = AVG(ЦенаСырья)
        FROM Сырье_1
        WHERE КодТипаСырья = (
            SELECT КодТипаСырья FROM Типы_сырья WHERE НаимТипаСырья = 'Продукты'
        );
        SET @Steps = @Steps + 1;
    END
END

-- Если напитки дороже продуктов
IF @DrinksAvgPrice > @ProductsAvgPrice
BEGIN
    WHILE @DrinksAvgPrice > @ProductsAvgPrice
    BEGIN
        UPDATE Сырье_1
        --делаем снижения цен на 20%
        SET ЦенаСырья = ЦенаСырья * 0.8
        WHERE КодТипаСырья = (
            SELECT КодТипаСырья FROM Типы_сырья WHERE НаимТипаСырья = 'Напитки'
        );

        -- пересчёт средней цены после снижения
        select @DrinksAvgPrice = AVG(ЦенаСырья)
        from Сырье_1
        where КодТипаСырья = (
            select КодТипаСырья from Типы_сырья where НаимТипаСырья = 'Напитки'
        );
        set @Steps = @Steps + 1;
    end
end


-- f) Итог: средние цены и число шагов

--результат после цикла
SELECT @ProductsAvgPrice AS СредняяЦенаПродуктов,
       @DrinksAvgPrice AS СредняяЦенаНапитков,
       @Steps AS КоличествоШагов;
