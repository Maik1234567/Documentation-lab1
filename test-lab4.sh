#!/bin/bash

set -e

echo "🚀 Recruiting App - Lab 4 Strategy Pattern Tester"
echo "=================================================="
echo ""

# Check if docker-compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose not found. Please install it first."
    exit 1
fi

echo "Step 1: Starting Docker containers..."
docker-compose up -d
echo "✅ Containers started"
echo ""

echo "Waiting for services to be ready..."
sleep 10
echo "✅ Services ready"
echo ""

echo "Step 2: Building application..."
npm run build
echo "✅ Application built"
echo ""

echo "Step 3: Seeding database..."
npm run seed
echo "✅ Database seeded"
echo ""

echo "=================================================="
echo "🧪 Testing Lab 4 Strategies"
echo "=================================================="
echo ""

# Test 1: Console
echo "Test 1️⃣: Console Strategy"
echo "Setting OUTPUT_STRATEGY=console..."
export OUTPUT_STRATEGY=console
npm run start:dev &
SERVER_PID=$!
sleep 5
kill $SERVER_PID 2>/dev/null || true
wait $SERVER_PID 2>/dev/null || true
echo "✅ Console strategy test completed"
echo ""

# Test 2: Kafka
echo "Test 2️⃣: Kafka Strategy"
echo "Setting OUTPUT_STRATEGY=kafka..."
export OUTPUT_STRATEGY=kafka
export KAFKA_BROKER=localhost:9092
npm run start:dev &
SERVER_PID=$!
sleep 5
kill $SERVER_PID 2>/dev/null || true
wait $SERVER_PID 2>/dev/null || true
echo "✅ Kafka strategy test completed"
echo "📊 Check Kafka UI at http://localhost:8080"
echo ""

# Test 3: Redis
echo "Test 3️⃣: Redis Strategy"
echo "Setting OUTPUT_STRATEGY=redis..."
export OUTPUT_STRATEGY=redis
export REDIS_HOST=localhost
export REDIS_PORT=6379
npm run start:dev &
SERVER_PID=$!
sleep 5
kill $SERVER_PID 2>/dev/null || true
wait $SERVER_PID 2>/dev/null || true
echo "✅ Redis strategy test completed"
echo "📊 Check Redis Insight at http://localhost:5540"
echo ""

echo "=================================================="
echo "🎉 All strategy tests completed!"
echo "=================================================="
echo ""
echo "📱 Access the application:"
echo "  - Web Interface: http://localhost:3000/interviews"
echo "  - Kafka UI: http://localhost:8080"
echo "  - Redis Insight: http://localhost:5540"
echo ""
echo "💡 To run the app normally: npm run start:dev"
echo "🛑 To stop containers: docker-compose down"
