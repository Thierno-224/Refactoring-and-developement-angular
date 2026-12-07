#!/bin/bash

if [ ! -f "angular.json" ] || [ ! -f "package.json" ]; then
    echo "Erreur de projet" >&2
    exit 1
fi

npm test -- --watch=false --browsers=ChromeHeadless --code-coverage
