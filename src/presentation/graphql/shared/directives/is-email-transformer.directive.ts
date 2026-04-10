import {getDirective, mapSchema, MapperKind} from "@graphql-tools/utils";
import {defaultFieldResolver, getNamedType, GraphQLSchema} from "graphql";
import {isEmail} from "class-validator";
import {ValidationError} from "../../../../domain/errors/domain.errors";

export function isEmailDirectiveTransformer(schema: GraphQLSchema) {
    const directiveName = 'isEmail';

    return mapSchema(
        schema, {
            [MapperKind.OBJECT_FIELD]: (fieldConfig, fieldName, typeName) => {
                const emailDirective = getDirective(schema, fieldConfig, directiveName)?.[0];

                if (emailDirective) {
                    const { resolve = defaultFieldResolver } = fieldConfig;
                    fieldConfig.resolve = async function (source, args,context, info) {
                        const result = await resolve(source, args, context, info);
                        if (!isEmail(result)) {
                            throw new ValidationError("Email format is invalid")
                        }

                        return result

                    }
                }
                return fieldConfig;
            },
            [MapperKind.MUTATION_ROOT_FIELD]: (fieldConfig, fieldName, typeName) => {
                const {resolve = defaultFieldResolver} = fieldConfig;
                fieldConfig.resolve = async function (source, args, context, info) {
                    const fieldArgs = info.parentType.getFields()[fieldName].args;

                    fieldArgs.forEach((arg) => {
                        const namedType = getNamedType(arg.type)

                        const inputType = schema.getType(namedType.name)
                        const fields = inputType?.getFields()

                        Object.values(fields).forEach((field) => {
                            const directive = field.astNode.directives[0]

                            if(!directive || directive?.name.value !== directiveName) return;

                            if(directive) {
                                Object.fromEntries(
                                    Object.entries(args).map(([key, value]) => {
                                        if(!isEmail(value.email)) {
                                            throw new ValidationError("Email format is not valid!")
                                        }
                                        return [key, value]
                                    })
                                )
                            }

                        })
                    })

                    return resolve(source, args, context, info)
                }

                return fieldConfig;
            }
        }
    );
}