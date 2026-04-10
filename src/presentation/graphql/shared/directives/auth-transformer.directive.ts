import {defaultFieldResolver, type GraphQLSchema} from "graphql";
import {getDirective, MapperKind, mapSchema} from "@graphql-tools/utils";
import type {AppContext} from "../../context.types";
import {UnauthorizedError} from "../../../../domain/errors/domain.errors";

export function authDirectiveTransformer(schema: GraphQLSchema) {
    const directiveName = 'auth'

    return mapSchema(schema, {
        [MapperKind.OBJECT_FIELD]: (fieldConfig, _,__) => {
            const authDirective = getDirective(schema, fieldConfig, directiveName)?.[0];
            if(authDirective) {
                const {resolve = defaultFieldResolver} = fieldConfig;
                fieldConfig.resolve = async function (src, args, context: AppContext, info) {
                    const user = context.user;
                    if(!user) throw new UnauthorizedError()

                    return resolve(src, args, context, info);
                }
                return fieldConfig;
            }
        }
    });
}