import type {ApolloServerPlugin, GraphQLRequestListener} from "@apollo/server";
import type {AppContext} from "./context.types";

export const setHttpPlugin: ApolloServerPlugin<AppContext> = {
    async requestDidStart(): Promise<GraphQLRequestListener<AppContext>> {
        return {
            async willSendResponse({ response }) {
                if (response.body.kind === 'single') {
                    const { singleResult: { errors } } = response.body;

                    if (errors && errors.length > 0) {
                        const extensions = errors[0]?.extensions as {
                            http?: { status: number }
                        };

                        const status = extensions?.http?.status;
                        if (typeof status === 'number') {
                            console.log("ALSALSL")
                            response.http.status = status;
                        } else {
                            console.log("EKSEE")
                            response.http.status = 500;
                        }

                    }
                }
            }
        }
    }
}