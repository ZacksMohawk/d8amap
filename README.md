# Zack's Mohawk Limited
## d8amap

## Overview

Tool for transforming data from one structure to another, via mapped key names, for use in ingesting data which may be formatted differently between two systems.

## How To Install

	npm install

## How To Configure

No configuration required.

## How To Setup Command Line Alias

To be able to run d8amap from any folder on Mac, run the following setup script.

	./setup_mac.sh

For Linux machines, run the following setup script.

	./setup_linux.sh

## How To Run

From any location, type the following:

	d8amap

This will then present you with a choice to transform any files in the Data folder, or create a mapping. A demo map and data are included, to make it easier to figure out how to use it.

To use this functionality in your application or service just include the MappingUtils.js class in your project directly and, in conjunction with your pre-defined mapping file, call the transform() function.
