# 📚 Recruiting App - Lab 2, 3, 4

## 🚀 Швидкий старт з Docker

### 1️⃣ Запусти контейнери

```bash
# Запусти всі сервіси (PostgreSQL, Kafka, Redis)
docker-compose up -d

# Перевір що все запустилось
docker-compose ps
```

### 2️⃣ Встанови залежності й запусти додаток

```bash
npm install
npm run seed  # Заповнить БД 2000 записами
npm run start:dev
```

---

## 🧪 Lab 4 - Testing Strategy Pattern

### 📋 Test 1: Console Strategy (за замовчуванням)

```bash
# Вивід в консоль
cp .env.docker .env
export OUTPUT_STRATEGY=console
npm run start:dev
```

**Очікуваний вивід:**
```
=====================================
🧪 Lab 4 - Strategy Pattern Demo
=====================================

[Lab4] 🚀 Using Console Strategy

[Lab4] 📂 Reading data from .../recruiting-data.csv
[Lab4] ✅ Loaded 2000 interview records

📋 === Interview Data Output (Console) ===

[Interview] Job: Senior Developer | Candidate: John Doe...
[Interview] Job: Backend Engineer | Candidate: Jane Smith...
...
✅ Processed 2000 interviews via Console Strategy
```

---

### 🚀 Test 2: Kafka Strategy

```bash
# 1. Запусти контейнери
docker-compose up -d

# 2. Змінюй конфіг
echo "OUTPUT_STRATEGY=kafka" >> .env
echo "KAFKA_BROKER=localhost:9092" >> .env

# 3. Запусти додаток
npm run start:dev
```

**Очікуваний вивід:**
```
[Lab4] 🚀 Using Kafka Strategy (broker=localhost:9092)

[Lab4] 📂 Reading data from .../recruiting-data.csv
[Lab4] ✅ Loaded 2000 interview records

[KafkaStrategy] Connected to broker
[KafkaStrategy] ✅ Sent 2000 interviews to topic "recruiting-interviews"
```

**Перевір Kafka (UI):**
- Відкрий: http://localhost:8080
- Перейди до Topics → recruiting-interviews
- Побачиш 2000 messages

---

### 🔴 Test 3: Redis Strategy

```bash
# 1. Контейнери вже запущені

# 2. Змінюй конфіг
echo "OUTPUT_STRATEGY=redis" >> .env
echo "REDIS_HOST=localhost" >> .env
echo "REDIS_PORT=6379" >> .env

# 3. Запусти додаток
npm run start:dev
```

**Очікуваний вивід:**
```
[Lab4] 🚀 Using Redis Strategy (localhost:6379)

[Lab4] 📂 Reading data from .../recruiting-data.csv
[Lab4] ✅ Loaded 2000 interview records

[RedisStrategy] Connected
[RedisStrategy] ✅ Stored 2000 interviews as hashes
```

**Перевір Redis (Redis Insight):**
- Відкрий: http://localhost:5540
- Перейди до Browser
- Побачиш ключи: `interview:*`
- Кожен ключ має 7 полів (jobId, candidateId, etc.)

---

## 📊 Архітектура

```
┌─────────────────────────────────────────────────────────────┐
│                         Application                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Lab 4: CsvReader → DataProcessor → Strategy         │   │
│  └──────────────────┬───────────────────────────────────┘   │
└─────────────────────┼──────────────────────────────────────┘
                      │
        ┌─────────────┼─────────────┐
        │             │             │
        ▼             ▼             ▼
   ┌─────────┐  ┌─────────┐  ┌─────────┐
   │ Console │  │ Kafka   │  │ Redis   │
   │ (stdout)│  │ :9092   │  │ :6379   │
   └─────────┘  └─────────┘  └─────────┘
```

---

## 🧹 Очистка

```bash
# Зупини контейнери
docker-compose down

# Видали дані (volume)
docker-compose down -v

# Видали всі контейнери
docker-compose down --remove-orphans
```

---

## 🔍 Корисні команди

```bash
# Перевір логи контейнера
docker-compose logs -f kafka
docker-compose logs -f redis
docker-compose logs -f postgres

# Зайди в контейнер
docker-compose exec postgres psql -U postgres -d recruiting_db
docker-compose exec redis redis-cli
```

---

## 📱 Web Interface

- **MVC App:** http://localhost:3000/interviews
- **Kafka UI:** http://localhost:8080
- **Redis Insight:** http://localhost:5540

---

## ✅ Чек-лист

- [ ] `docker-compose up -d` - контейнери запущені
- [ ] `npm run seed` - БД заповнена
- [ ] `npm run start:dev` - додаток запущено
- [ ] http://localhost:3000/interviews - веб працює
- [ ] Lab 4 вивід в консолі - CSV читається
- [ ] http://localhost:8080 - Kafka UI показує messages
- [ ] http://localhost:5540 - Redis Insight показує дані
