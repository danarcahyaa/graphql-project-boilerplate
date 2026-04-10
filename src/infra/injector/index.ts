import {asClass, asValue, createContainer, InjectionMode} from 'awilix';
import type {Cradle} from "./types";
import prisma from "../database/postgres/prisma.client";
import {winstonLogger} from "../loggers/winston";

const diContainer = createContainer<Cradle>(
    {
        injectionMode: InjectionMode.PROXY,
        strict: true
    }
)

diContainer.register({
    prisma: asValue(prisma),
    logger: asValue(winstonLogger),
})


await diContainer.loadModules(
    [
        'src/application/usecases/**/*.usecase.ts',
        'src/infra/database/inMemory/repositories-impl/inMemory.*.repository.impl.ts',
        'src/infra/database/postgres/repositories-impl/**/postgres.*.repository.impl.ts',
        'src/presentation/rest/**/*.controller.ts'

    ],
    {
        formatName: (name) => {
            const camel = name.replace(/[-_.]([a-z])/g, (g) => g[1]!.toUpperCase());
            return camel.replace(/Usecase$/, 'UseCase')

        },
        resolverOptions: {
            register: asClass,
            lifetime: 'SCOPED'
        },
        esModules:true
    }
);

export {diContainer}