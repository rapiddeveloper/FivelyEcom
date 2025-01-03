import { KeyConversionStrategy, RequestMethod } from "../RequestMethod"

export type RequestConfig = {
    method: RequestMethod
    headers: HeadersInit_
    body?: BodyInit_
    params?: {
        [key: string]: string;
    }
    onRetry?: (headers: HeadersInit_) => Promise<HeadersInit_ | undefined>
    keyConversionStrategy?: KeyConversionStrategy 
    signal?: AbortSignal 
}