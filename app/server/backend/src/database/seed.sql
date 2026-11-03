-- сидовые данные, повторяющие frontend/src/data/*.js, чтобы настоящий API возвращал тот же контент, что фронтенд показывает в офлайн/демо-режиме. запуск: psql "$DATABASE_URL" -f db/seed.sql

INSERT INTO countries (slug, name, city, region, lat, lon, image_url, description, rating) VALUES
('tokyo', 'Япония', 'Токио', 'Азия', 35.68, 139.69, '/photos/tokyo.jpg', 'Погрузитесь в футуристический мегаполис, где древние традиции встречаются с передовыми технологиями.', 4.8),
('seoul', 'Южная Корея', 'Сеул', 'Азия', 37.57, 126.98, '/photos/seoul.jpg', 'Столица K-Pop и высоких технологий: королевские дворцы, парки и ультрасовременные моллы.', 4.6),
('paris', 'Франция', 'Париж', 'Европа', 48.85, 2.35, '/photos/paris.jpg', 'Город любви и света — Эйфелева башня, Лувр и изысканная французская кухня.', 4.9),
('amsterdam', 'Нидерланды', 'Амстердам', 'Европа', 52.37, 4.90, '/photos/amsterdam.jpg', 'Город каналов и свободы: велосипеды, музеи Ван Гога и уникальная архитектура.', 4.5),
('copenhagen', 'Дания', 'Копенгаген', 'Европа', 55.68, 12.57, '/photos/copenhagen.jpg', 'Самый счастливый город Европы. Хюгге, парк Тиволи и скандинавский дизайн.', 4.7),
('oslo', 'Норвегия', 'Осло', 'Европа', 59.91, 10.75, '/photos/oslo.jpg', 'Современная столица среди фьордов и лесов — рай для любителей активного отдыха.', 4.6),
('stockholm', 'Швеция', 'Стокгольм', 'Европа', 59.33, 18.06, '/photos/stockholm.jpg', 'Город на 14 островах: Гамла Стан, Королевский дворец и музей Васа.', 4.5),
('new-york', 'США', 'Нью-Йорк', 'Америка', 40.71, -74.01, '/photos/new-york.jpg', 'Город, который никогда не спит. Статуя Свободы, Таймс-сквер, Центральный парк.', 4.7),
('dubai', 'ОАЭ', 'Дубай', 'Ближний Восток', 25.20, 55.27, '/photos/dubai.jpg', 'Оазис роскоши и футуризма в пустыне: Бурдж-Халифа и искусственные острова.', 4.8),
('buenos-aires', 'Аргентина', 'Буэнос-Айрес', 'Америка', -34.60, -58.38, '/photos/buenos-aires.jpg', 'Страстное танго, широкие авеню и колоритные кварталы Ла-Бока и Реколета.', 4.7),
('reykjavik', 'Исландия', 'Рейкьявик', 'Европа', 64.13, -21.82, '/photos/reykjavik.jpg', 'Северное сияние, гейзеры и голубая лагуна на краю света.', 4.9),
('helsinki', 'Финляндия', 'Хельсинки', 'Европа', 60.17, 24.94, '/photos/helsinki.jpg', 'Дизайн, сауны и архипелаг из сотен островов в шаговой доступности от центра.', 4.6),
('vilnius', 'Литва', 'Вильнюс', 'Европа', 54.69, 25.28, '/photos/vilnius.jpg', 'Барочный Старый город и один из крупнейших исторических центров Европы.', 4.5),
('riga', 'Латвия', 'Рига', 'Европа', 56.95, 24.11, '/photos/riga.jpg', 'Столица ар-нуво на Балтике — сотни исторических фасадов и Домский собор.', 4.5),
('tallinn', 'Эстония', 'Таллин', 'Европа', 59.44, 24.75, '/photos/tallinn.jpg', 'Средневековый Старый город под охраной ЮНЕСКО.', 4.6),
('dublin', 'Ирландия', 'Дублин', 'Европа', 53.35, -6.26, '/photos/dublin.jpg', 'Литературная столица с живой музыкой в пабах Темпл-Бар.', 4.6),
('luxembourg', 'Люксембург', 'Люксембург', 'Европа', 49.61, 6.13, '/photos/luxembourg.jpg', 'Город-крепость на скалах и один из финансовых центров Европы.', 4.7),
('valletta', 'Мальта', 'Валлетта', 'Европа', 35.90, 14.51, '/photos/valletta.jpg', 'Крепостной город рыцарей Мальтийского ордена на Средиземном море.', 4.7),
('singapore', 'Сингапур', 'Сингапур', 'Азия', 1.35, 103.82, '/photos/singapore.jpg', 'Город-сад будущего с одной из лучших кухонь Азии.', 4.8),
('bangkok', 'Таиланд', 'Бангкок', 'Азия', 13.76, 100.50, '/photos/bangkok.jpg', 'Золотые храмы, плавучие рынки и уличная еда.', 4.6),
('kuala-lumpur', 'Малайзия', 'Куала-Лумпур', 'Азия', 3.14, 101.69, '/photos/kuala-lumpur.jpg', 'Башни Петронас и плавильный котёл культур Юго-Восточной Азии.', 4.6),
('vienna', 'Австрия', 'Вена', 'Европа', 48.21, 16.37, '/photos/vienna.jpg', 'Императорские дворцы и концерты классической музыки почти каждый вечер.', 4.8),
('rome', 'Италия', 'Рим', 'Европа', 41.90, 12.50, '/photos/rome.jpg', 'Вечный город: Колизей, фонтан Треви и незабываемая паста.', 4.9),
('mexico-city', 'Мексика', 'Мехико', 'Америка', 19.43, -99.13, '/photos/mexico-city.jpg', 'Одна из крупнейших агломераций мира с древними пирамидами рядом.', 4.5);

INSERT INTO tours (country_id, title, price, old_price, duration_nights, badge) VALUES
((SELECT id FROM countries WHERE slug='tokyo'),        'Тур в Токио',        150000, NULL, 7, 'Хит продаж'),
((SELECT id FROM countries WHERE slug='seoul'),        'Тур в Сеул',         125000, NULL, 7, NULL),
((SELECT id FROM countries WHERE slug='paris'),        'Тур в Париж',        150000, NULL, 7, 'Хит продаж'),
((SELECT id FROM countries WHERE slug='amsterdam'),    'Тур в Амстердам',    150000, NULL, 7, NULL),
((SELECT id FROM countries WHERE slug='copenhagen'),   'Тур в Копенгаген',   200000, NULL, 7, NULL),
((SELECT id FROM countries WHERE slug='oslo'),         'Тур в Осло',         200000, NULL, 7, NULL),
((SELECT id FROM countries WHERE slug='stockholm'),    'Тур в Стокгольм',    200000, NULL, 7, NULL),
((SELECT id FROM countries WHERE slug='new-york'),     'Тур в Нью-Йорк',     180000, NULL, 7, NULL),
((SELECT id FROM countries WHERE slug='dubai'),        'Тур в Дубай',        150000, NULL, 7, 'Хит продаж'),
((SELECT id FROM countries WHERE slug='buenos-aires'), 'Тур в Буэнос-Айрес', 150000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='reykjavik'),    'Тур в Рейкьявик',    200000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='helsinki'),     'Тур в Хельсинки',    150000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='vilnius'),      'Тур в Вильнюс',       75000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='riga'),         'Тур в Ригу',          75000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='tallinn'),      'Тур в Таллин',        75000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='dublin'),       'Тур в Дублин',       200000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='luxembourg'),   'Тур в Люксембург',   200000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='valletta'),     'Тур в Валлетту',     150000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='singapore'),    'Тур в Сингапур',     200000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='bangkok'),      'Тур в Бангкок',       75000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='kuala-lumpur'), 'Тур в Куала-Лумпур', 150000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='vienna'),       'Тур в Вену',         150000, NULL, 7, 'Новинка'),
((SELECT id FROM countries WHERE slug='rome'),         'Тур в Рим',          150000, NULL, 7, 'Хит продаж'),
((SELECT id FROM countries WHERE slug='mexico-city'),  'Тур в Мехико',       150000, NULL, 7, 'Новинка');

INSERT INTO hotels (country_id, name, image_url, rating, stars, beach_distance_m, price_per_night, amenities) VALUES
((SELECT id FROM countries WHERE slug='dubai'), 'Azure Palm Resort', '/photos/dubai.jpg', 4.8, 5, 20, 18500, '["Собственный пляж","Спа","3 бассейна","Все включено"]'),
((SELECT id FROM countries WHERE slug='dubai'), 'Marina Bay Towers', '/photos/dubai.jpg', 4.5, 4, 450, 11200, '["Трансфер до пляжа","Фитнес-центр","Завтрак включён"]'),
((SELECT id FROM countries WHERE slug='dubai'), 'Desert Rose Boutique', '/photos/dubai.jpg', 4.3, 4, 1200, 8300, '["Бассейн на крыше","Завтрак включён"]'),
((SELECT id FROM countries WHERE slug='paris'), 'Le Marais Boutique', '/photos/paris.jpg', 4.7, 4, NULL, 14800, '["Завтрак включён","Консьерж","В центре города"]'),
((SELECT id FROM countries WHERE slug='paris'), 'Tour Eiffel Suites', '/photos/paris.jpg', 4.6, 5, NULL, 21500, '["Вид на башню","Спа","Мишленовский ресторан"]'),
((SELECT id FROM countries WHERE slug='tokyo'), 'Shibuya Sky Hotel', '/photos/tokyo.jpg', 4.9, 5, NULL, 19700, '["Панорамный бар","Онсэн","Трансфер из аэропорта"]'),
((SELECT id FROM countries WHERE slug='tokyo'), 'Asakusa Ryokan', '/photos/tokyo.jpg', 4.6, 3, NULL, 9600, '["Традиционный татами","Завтрак включён"]');


INSERT INTO reviews (country_id, author_name, rating, text, photo_url) VALUES
((SELECT id FROM countries WHERE slug='tokyo'), 'Камилла П.', 5, 'YungFly подобрали идеальный маршрут по Токио за два дня. Отель — точно как на фото.', '/photos/tokyo.jpg'),
((SELECT id FROM countries WHERE slug='dubai'), 'Дмитрий О.', 5, 'Летели в Дубай по подсказке YungFly — маршрут собрали идеально под наши даты.', '/photos/dubai.jpg'),
((SELECT id FROM countries WHERE slug='paris'), 'Анастасия И.', 5, 'Свадебное путешествие в Париж организовали до мелочей.', '/photos/paris.jpg'),
((SELECT id FROM countries WHERE slug='rome'), 'Мария Р.', 5, 'Рим запомнится надолго. Отдельное спасибо за подборку экскурсий не по шаблону.', NULL),
((SELECT id FROM countries WHERE slug='singapore'), 'Тимур В.', 5, 'PDF-ваучер с QR-кодом приняли на стойке регистрации мгновенно.', NULL),
((SELECT id FROM countries WHERE slug='vilnius'), 'Ольга П.', 5, 'Вильнюс — отличное направление для короткой поездки на выходные.', NULL);
