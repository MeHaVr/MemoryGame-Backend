## Description

This NestJS project was created to handle the requests from the memory-app-frontend.

## Prerequisites

- Docker Daemon running
- Dev Containers Extension installed

## How to run

1. Open project in container
2. Set up Environment Variables
   - Create an .env file in the root directory.
   - Copy the contents of example.env into .env.
3. Run Migrations
   - In the terminal, execute: `npm run migrate`.
4. Start the Development Server
   - In the terminal, execute: `npm run start:dev`.
5. Test the Requests
   - Use the request.http file to test your requests and you should get a successful response.

## Images

Access images directly from the backend server, for example: `http://localhost:3000/images/cat.png`

## Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Troubleshooting

Possible Issues and Solutions

1. Port Conflicts
   - Issue: Another process is using the required port.
   - Solution: Stop all running containers and other projects that might be using the same port.
2. Local Package Installation Issues:
   - Issue: Packages are installed locally instead of in the container.
   - Solution: Delete the node_modules folder locally and rebuild the container.

## Helpful Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [Docker Documentation](https://docs.docker.com/)
- [VSCode Remote - Containers Extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
