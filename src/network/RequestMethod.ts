export enum RequestMethod {
    GET = "GET",
    POST = "POST",
    PATCH = "PATCH",
    PUT = "PUT",
    DELETE = "DELETE"
}

export enum KeyConversionStrategy {
    SnakeToCamelCase,
    CamelToSnakeCase,
    Default
}