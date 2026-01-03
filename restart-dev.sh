#!/bin/bash
# Artitec Frontend - Clean Restart Script

echo "🧹 Cleaning up old processes..."
pkill -9 -f "next dev" 2>/dev/null
pkill -9 -f "next-server" 2>/dev/null

# Kill processes on ports 3000-3005
for port in 3000 3001 3002 3003 3004 3005; do
  lsof -ti:$port 2>/dev/null | xargs kill -9 2>/dev/null
done

sleep 2

echo "🗑️  Clearing build cache..."
rm -rf .next

echo "🚀 Starting Next.js dev server..."
npm run dev
