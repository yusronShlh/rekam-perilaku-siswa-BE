<p align="center">
  <a href="#" target="blank"><img src="./assets/images/logo_light.png" width="90" alt="NoteMatic Logo" /></a>
</p>

<p align="center">Disciline RESTful API</p>
<p align="center">

## Description

Disciline adalah aplikasi Sistem Informasi Pelanggaran Siswa (SIPS) yang bertujuan untuk mencatat, mengelola, dan melaporkan pelanggaran yang dilakukan siswa di lingkungan sekolah.

- **Version :** v1.0.0
- **Developer :** Yusron Sholeh
- **Released On :** DES 13, 2026
- **Status :** Stable Release
- **Contact :** [yusron.sholeh12@gmail.com](mailto:yusron.sholeh12@gmail.com)

## Contents

1. [Description](#description)
2. [System Requirements](#system-requirements)
3. [Tech Stack](#tech-stack)
4. [Security](#security)
5. [Installation](#installation)
6. [Setup Environment Variable](#setup-environtment-variable)
7. [Project Structure](#project-structure)
8. [Running the App](#running-the-app)
9. [API Endpoints](#api-endpoints)
   - [Users API](#users-api)
  
   - [Tipe Pelanggaran API](#tipe-pelanggaran-api)
   - [Guru API](#guru-api)
   - [Kelas API](#kelas-api)
   - [Siswa API](#siswa-api)
   - [Pelanggaran API](#pelanggaran-api)
10. [Authorization](#authorization)
11. [API Documentation](#api-documentation)

## System Requirements

- Linux, Windows or MacOS
- Node.js v14 or later
- MySQL 5.7 or later
- npm (Node Package Manager)

## Tech Stack

- Nest JS
- Type ORM
- MySQL
- TypeScript
- Node JS

## Security

- Authentication
- Encryption and Hasing
- Authorization
- Cors
- Rate Limiting
- Helmet

## Installation

```bash
# Navigate to project repository
$ cd rekam-perilaku-siswa-BE

# Install all dependencies
$ npm install
```

## Setup Environment Variable

```bash
# Change name file
$ cp .env.example .env

# Environment
PORT= # Your Port RESTful API
DATABASE_HOST= # Your Host Database
DATABASE_PORT= # Your Port Database
DATABASE_USERNAME= # Your Username Database
DATABASE_PASSWORD= # Your Password Database
DATABASE_SYNCHRONIZE= # Your Synchronize Database
JWT_SECRET= # Your Secret Key JWT
```

## Project Structure

```plaintext
NoteMatic/
|-- assets/                                         	# Assets file
|-- docs/  						# Documentation file
|-- dist/                                           	# Distribution file
|-- node_modules/                                   	# Node.js modules
|-- src/
|   |-- api/                                        	# API application
|   |   |-- guru/                           		# Guru API
|   |   |   |-- dto/                                	# Data transfer object (dto)
|   |   |   |-- entities/                           	# Entity tabel
|   |   |   |-- guru.controller.ts
|   |   |   |-- guru.module.ts
|   |   |   |-- guru.service.ts
|   |   |   |-- guru.validation.ts
|   |   |-- kelas/                        		# Kelas API
|   |   |   |-- dto/                                	# Data transfer object (dto)
|   |   |   |-- entities/                           	# Entity tabel
|   |   |   |-- kelas.controller.ts
|   |   |   |-- kelas.module.ts
|   |   |   |-- kelas.service.ts
|   |   |   |-- kelas.validation.ts
|   |   |   |-- tipe-pelanggaran/			# Tipe Pelanggaran API
|   |   |   |	|-- dto/				# Data transfer object (dto)
|   |   |   |	|-- entities/				# Entity tabel
|   |   |   |	|-- tipe-pelanggaran.controller.ts
|   |   |   |	|-- tipe-pelanggaran.module.ts
|   |   |   |	|-- tipe-pelanggaran.validation.ts
|   |   |-- pelanggaran/                           	# Pelanggaran API
|   |   |   |-- dto/                                	# Data transfer object (dto)
|   |   |   |-- entities/                           	# Entity tabel
|   |   |   |-- pelanggaran.controller.ts
|   |   |   |-- pelanggaran.module.ts
|   |   |   |-- pelanggaran.service.ts
|   |   |   |-- pelanggaran.validation.ts
|   |   |-- siswa/                            		# Siswa API
|   |   |   |-- dto/                                	# Data transfer object (dto)
|   |   |   |-- entities/                           	# Entity tabel
|   |   |   |-- siswa.controller.ts
|   |   |   |-- siswa.module.ts
|   |   |   |-- siswa.service.ts
|   |   |   |-- siswa.validation.ts
|   |   |-- users/                                  	# Users API
|   |   |   |-- dto/                                	# Data transfer object (dto)
|   |   |   |-- entities/                           	# Entity tabel
|   |   |   |-- users.controller.ts
|   |   |   |-- users.module.ts
|   |   |   |-- users.service.ts
|   |   |   |-- users.validation.ts
|   |   |-- api.module.ts                           	# API module
|   |-- common/                                     	# Common file
|   |   |-- database/
|   |   |-- decorator/
|   |   |-- dto/
|   |   |-- error/
|   |   |-- guard/
|   |   |-- libs/
|   |   |-- middleware/
|   |   |-- strategy/
|   |   |-- validation/
|   |   |-- common.module.ts                        	# Module common
|   |-- app.module.ts                               	# Root module for the application
|   |-- main.ts                                     	# Entry point for the application
|-- .env                                            	# Environment variables
|-- .eslintrc.js                                    	# Eslint file
|-- .gitignore                                      	# Git ignore file
|-- .prettier                                       	# Prettier formater file
|-- nest-cli.json                                   	# NestJS configuration
|-- package-lock.json                               	# Exact version dependencies
|-- package.json                                    	# Node.js project metadata
|-- README.md                                       	# Project README file
|-- tsconfig.build.json                             	# TypeScript build configuration
|-- tsconfig.json                                   	# TypeScript configuration
```

## Running The App

```bash
# watch mode
$ npm run start

# development mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## API Endpoints

### Users API

|         Summary          |          Endpoint          | Method | Authorization |
| :----------------------: | :------------------------: | :----: | :-----------: |
|       Sign up user       |     /api/users/signup      |  POST  |       -       |
|       Sign in user       |     /api/users/signin      |  POST  |       -       |
| Get data user with token |         /api/users         |  GET   | Bearer Token  |
|     Update password      | /api/users/update-password |  PUT   | Bearer Token  |
|      Sign out user       |     /api/users/signout     | DELETE | Bearer Token  |

### Tipe Pelanggaran API

|             Summary             |                     Endpoint                     | Method | Authorization |
| :-----------------------------: | :----------------------------------------------: | :----: | :-----------: |
|     Create Tipe Pelanggaran     |           /api/tipe-pelanggaran           |  POST  | Bearer Token  |
|  Get All Data Tipe Pelanggaran  |           /api/tipe-pelanggaran           |  GET   | Bearer Token  |
| Get Data Tipe Pelanggaran By ID | /api/tipe-pelanggaran/{tipePelanggaranId} |  GET   | Bearer Token  |
|     Update Tipe Pelanggaran     | /api/tipe-pelanggaran/{tipePelanggaranId} |  PUT   | Bearer Token  |
|     Delete Tipe Pelanggaran     | /api/tipe-pelanggaran/{tipePelanggaranId} | DELETE | Bearer Token  |


### Guru API

|       Summary       |      Endpoint      | Method | Authorization |
| :-----------------: | :----------------: | :----: | :-----------: |
|     Create Guru     |     /api/guru      |  POST  | Bearer Token  |
|  Get All Data Guru  |     /api/guru      |  GET   | Bearer Token  |
| Get Data Guru By ID | /api/guru/{guruId} |  GET   | Bearer Token  |
|     Update Guru     | /api/guru/{guruId} | PATCH  | Bearer Token  |
|     Delete Guru     | /api/guru/{guruId} | DELETE | Bearer Token  |

### Kelas API

|       Summary        |       Endpoint       | Method | Authorization |
| :------------------: | :------------------: | :----: | :-----------: |
|     Create Kelas     |      /api/kelas      |  POST  | Bearer Token  |
|  Get All Data Kelas  |      /api/kelas      |  GET   | Bearer Token  |
| Get Data Kelas By ID | /api/kelas/{kelasId} |  GET   | Bearer Token  |
|     Update Kelas     | /api/kelas/{kelasId} | PATCH  | Bearer Token  |
|     Delete Kelas     | /api/kelas/{kelasId} | DELETE | Bearer Token  |

### Siswa API

|       Summary        |       Endpoint       | Method | Authorization |
| :------------------: | :------------------: | :----: | :-----------: |
|     Create Siswa     |      /api/siswa      |  POST  | Bearer Token  |
|  Get All Data Siswa  |      /api/siswa      |  GET   | Bearer Token  |
| Get Data Siswa By ID | /api/siswa/{siswaId} |  GET   | Bearer Token  |
|     Update Siswa     | /api/siswa/{siswaId} | PATCH  | Bearer Token  |
|     Delete Siswa     | /api/siswa/{siswaId} | DELETE | Bearer Token  |

### Pelanggaran API

|         Summary          |             Endpoint             | Method | Authorization |
| :----------------------: | :------------------------------: | :----: | :-----------: |
|    Create Pelanggaran    |         /api/pelanggaran         |  POST  | Bearer Token  |
| Get All Data Pelanggaran |         /api/pelanggaran         |  GET   | Bearer Token  |
|  Get Pelanggaran By ID   | /api/pelanggaran/{pelanggaranId} |  GET   | Bearer Token  |
|    Update Pelanggaran    | /api/pelanggaran/{pelanggaranId} | PATCH  | Bearer Token  |

## Authorization

Use the following steps to get an authorization token:

- Log in using the /api/users/signin endpoints.
- Use the token received in the response to authorize further requests.

## API Documentation

- http://{your_url}/api/documentation
