#!/bin/bash

touch ~/.zshrc

D8AMAPSET=false

while read -r line
do
	if [[ "$line" =~ ^"alias d8amap="* ]]; then
		D8AMAPSET=true
	fi
done < ~/.zshrc

NEWLINESET=false

if [[ "$D8AMAPSET" != true ]]; then
	if [[ "$NEWLINESET" != true ]]; then
		echo '' >> ~/.zshrc
		NEWLINESET=true
	fi
	echo "Setting 'd8amap' alias";
	echo "alias d8amap='dt=\$(pwd); cd $(pwd); node --no-warnings d8amap.js -folderPath \$dt; cd \$dt;'" >> ~/.zshrc
fi

source ~/.zshrc

echo "Setup complete"