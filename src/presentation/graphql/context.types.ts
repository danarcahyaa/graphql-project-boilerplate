import type {loadersFactory} from "./loaders.factory";
import type {AwilixContainer} from "awilix";
import type {AppContextCradle} from "../../infra/injector/types";
import type {User} from "../../domain/entities/user.entity";
export interface AppContext {
    user: User | null
    container: AwilixContainer<AppContextCradle> ,
    loaders: ReturnType<typeof loadersFactory>,
}