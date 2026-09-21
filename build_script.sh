#!/bin/bash
if [ -e $1 ]; then
  exit 1
fi

# Check git status
# GIT_STATUS=$(git status -s)
# if [ -n "$GIT_STATUS" ]; then
#   git reset --hard
# fi

# Get latest code
# git pull origin $1

# Check pm2 status
PM2_NAME="currinda_$1"
OUTPUT=$(pm2 pid $PM2_NAME)
CHECK="NO"

if [ -n "$OUTPUT" ]; then
  CHECK="YES"
else
  CHECK="NO"
fi

COMMAND=""

# Run build commands
npm install
npm run build

# Decide PM2 script
if [ $CHECK == "NO" ]; then
  COMMAND="pm2 start npm --name $PM2_NAME -- run serve:$1"
else
  COMMAND="pm2 reload $PM2_NAME"
fi

# Run pm2 command
$COMMAND
