
#!/bin/sh
find . -mindepth 1 -maxdepth 1 \( -type f -o -type d \) -print | wc -l | tr -d '[:space:]'
