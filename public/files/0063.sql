-------- МЕБЕЛЬНЫЙ САЛОН --------

CREATE DATABASE Furniture
GO
USE Furniture
GO

-- 1. Таблица: Должности
CREATE TABLE Должности (
	КодДолжности INT PRIMARY KEY IDENTITY NOT NULL,
	Наименование NVARCHAR(32) UNIQUE NOT NULL
)
GO

-- 2. Таблица: Категории мебели
CREATE TABLE КатегорииМебели (
	КодКатегории INT PRIMARY KEY IDENTITY NOT NULL,
	НазваниеКатегории NVARCHAR(32) UNIQUE NOT NULL
)
GO

-- 3. Таблица: Поставщики (Новый справочник)
CREATE TABLE Поставщики (
	КодПоставщика INT PRIMARY KEY IDENTITY NOT NULL,
	Наименование NVARCHAR(100) UNIQUE NOT NULL,
	Телефон NVARCHAR(16) NULL,
	Адрес NVARCHAR(150) NULL
)
GO

-- 4. Таблица: Сотрудники
CREATE TABLE Сотрудники (
	КодСотрудника INT PRIMARY KEY IDENTITY NOT NULL,
	КодДолжности INT NOT NULL,
	ФИО NVARCHAR(64) NOT NULL,
	Зарплата REAL NOT NULL CHECK(Зарплата >= 500),
	-- Проверка возраста (не младше 18 лет)
	ДатаРождения DATE NOT NULL CHECK(ДатаРождения <= DATEADD(year, -18, GETDATE())),
	
	CONSTRAINT FK_Сотрудники_Должности FOREIGN KEY (КодДолжности) 
	REFERENCES Должности(КодДолжности)
	ON DELETE CASCADE
	ON UPDATE CASCADE
)
GO

-- 5. Таблица: Покупатели
CREATE TABLE Покупатели (
	КодПокупателя INT PRIMARY KEY IDENTITY NOT NULL,
	ФИО NVARCHAR(64) NOT NULL,
	Телефон NVARCHAR(16) UNIQUE NOT NULL
)
GO

-- 6. Таблица: Мебель (Удалено поле ВНаличии)
CREATE TABLE Мебель (
	КодМебели INT PRIMARY KEY IDENTITY NOT NULL,
	Название NVARCHAR(64) UNIQUE NOT NULL,
	КодКатегории INT NOT NULL,
	Цена REAL NOT NULL CHECK(Цена > 0),
	
	CONSTRAINT FK_Мебель_Категории FOREIGN KEY (КодКатегории) 
	REFERENCES КатегорииМебели(КодКатегории)
	ON DELETE CASCADE
	ON UPDATE CASCADE
)
GO

-- 7. Таблица: Заказы (Заголовок продажи/расхода)
CREATE TABLE Заказы (
	КодЗаказа INT PRIMARY KEY IDENTITY NOT NULL,
	КодПокупателя INT NOT NULL,
	КодСотрудника INT NOT NULL,
	ДатаЗаказа DATE NOT NULL DEFAULT(GETDATE()),
	CтатусЗаказа NVARCHAR(16) NOT NULL CHECK(CтатусЗаказа IN ('Новый', 'Обработка', 'Доставлен', 'Отменен')),
	
	CONSTRAINT FK_Заказы_Покупатели FOREIGN KEY (КодПокупателя) 
	REFERENCES Покупатели(КодПокупателя)
	ON DELETE NO ACTION -- Сохранение истории заказов
	ON UPDATE CASCADE,
	
	CONSTRAINT FK_Заказы_Сотрудники FOREIGN KEY (КодСотрудника) 
	REFERENCES Сотрудники(КодСотрудника)
	ON DELETE NO ACTION -- Сохранение истории, даже если сотрудник уволен
	ON UPDATE CASCADE
)
GO

-- 9. Таблица: ДвижениеМебели (Центральный регистр всех операций)
CREATE TABLE ДвижениеМебели (
	КодДвижения INT PRIMARY KEY IDENTITY NOT NULL,
	КодМебели INT NOT NULL,
	
	-- Тип движения: 'Поступление' (приход) или 'Продажа' (расход)
	ТипДвижения NVARCHAR(16) NOT NULL CHECK(ТипДвижения IN (N'Поступление', N'Продажа')), 
	
	ДатаДвижения DATE NOT NULL DEFAULT(GETDATE()),
	Количество INT NOT NULL CHECK(Количество > 0),
	
	-- ЦЕНОВАЯ ИНФОРМАЦИЯ
	ЦенаЗакупки REAL NULL CHECK(ЦенаЗакупки > 0), -- Для Поступления
	ЦенаПродажи REAL NULL CHECK(ЦенаПродажи > 0), -- Для Продажи
	Скидка REAL NULL CHECK(Скидка >= 0 AND Скидка <= 1), -- Для Продажи
	
	-- ССЫЛКИ НА КОНТРАГЕНТОВ
	КодПоставщика INT NULL, -- Заполняется, если ТипДвижения = 'Поступление'
	КодЗаказа INT NULL,      -- Заполняется, если ТипДвижения = 'Продажа'
	
	-- Уникальность: Один товар не может быть дважды в одном заказе/поставке
	CONSTRAINT UQ_КодЗаказа_КодМебели UNIQUE (КодЗаказа, КодМебели), 

	-- СВЯЗИ
	CONSTRAINT FK_Движение_Мебель FOREIGN KEY (КодМебели) 
	REFERENCES Мебель(КодМебели)
	ON DELETE NO ACTION ON UPDATE CASCADE,
	
	CONSTRAINT FK_Движение_Поставщики FOREIGN KEY (КодПоставщика) 
	REFERENCES Поставщики(КодПоставщика)
	ON DELETE NO ACTION ON UPDATE CASCADE,
	
	CONSTRAINT FK_Движение_Заказы FOREIGN KEY (КодЗаказа) 
	REFERENCES Заказы(КодЗаказа)
	ON DELETE CASCADE ON UPDATE CASCADE,
	
	-- Проверяет, что поля заполнены в соответствии с ТипомДвижения
	CONSTRAINT CHK_Движение_Логика CHECK (
		-- Логика для ПОСТУПЛЕНИЯ
		(ТипДвижения = N'Поступление' AND КодПоставщика IS NOT NULL AND КодЗаказа IS NULL AND ЦенаЗакупки IS NOT NULL AND ЦенаПродажи IS NULL AND Скидка IS NULL) 
		OR
		-- Логика для ПРОДАЖИ (Скидка может быть NULL, если 0)
		(ТипДвижения = N'Продажа' AND КодЗаказа IS NOT NULL AND КодПоставщика IS NULL AND ЦенаПродажи IS NOT NULL AND ЦенаЗакупки IS NULL)
	)
)
GO
