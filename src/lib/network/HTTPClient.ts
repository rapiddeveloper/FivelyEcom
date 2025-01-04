 
 
import camelcaseKeys from 'camelcase-keys';
  import { KeyConversionStrategy } from './RequestMethod';
import snakecaseKeys from 'snakecase-keys';
import { RequestError } from './RequestError';
import { Result, ResultType } from '../../@types/Result';
import { RequestConfig } from '../../@types/RequestConfig';
import { DataObj } from '../../@types/Misc';


class HTTPClient {

  private camelToSnakeCaseKeys(obj: DataObj): any {

    if (typeof obj !== 'object' || obj === null) {
      return obj;
    }
  
    // throw if obj is not an object
  
    return Object.keys(obj).reduce((acc: DataObj, key) => {
      const snakeCaseKey = this.camelToSnakeCase(key);
      acc[snakeCaseKey] = this.camelToSnakeCaseKeys(obj[key]);
      return acc;
    }, {});
  }

  private snakeToCamelCaseKeys(obj: DataObj): any {
    if (typeof obj !== 'object' || obj === null) {
      return obj;
    }
  
    // throw if is an obj
  
    return Object.keys(obj).reduce((acc: DataObj, key) => {
      const camelCaseKey = this.snakeToCamelCase(key);
       
      acc[camelCaseKey] = this.snakeToCamelCaseKeys(obj[key]);
      return acc;
    }, {});
  }
  
  

  async sendRequest<T>(
    endpointUrl: URL,
    config: RequestConfig,
    
  ): Promise<Result<T, RequestError>> {
    const { method, headers, params, body } = config;

    if (params) {
      Object.keys(params).forEach((key) =>
        endpointUrl.searchParams.append(key, params[key])
      );
    }
    
    
     
    // set Content-Type if necessary
    const requestHeaders = new Headers(config.headers);
    if (!requestHeaders.get("content-type")) {
      requestHeaders.set("Content-Type", "application/json");
    }

    try {
      const response = await fetch(endpointUrl, {
        method: method,
        headers: requestHeaders,
        body: body || undefined,
        signal: config.signal
      });

      console.log(response)
      if (response.ok) {
       
       let data: any
       const responseType = response.headers.get("content-type")
      //  if (responseType === null) {
      //   return {
      //     error: RequestError.unexpected("Response type not supported"), 
      //     type: ResultType.Failure
      //    }
      //  }
        

        if (responseType?.includes("text")) {
          data = await response.text();
        } else if (responseType?.includes("json")) {
          data = await response.json();
          if (config?.keyConversionStrategy === KeyConversionStrategy.SnakeToCamelCase) {
            data = camelcaseKeys(data, {deep: true})
            //data = this.snakeToCamelCaseKeys(data)
             
          } else if (config?.keyConversionStrategy === KeyConversionStrategy.CamelToSnakeCase) {
            data = snakecaseKeys(data, {deep: true}) //this.camelToSnakeCaseKeys(data)
          } 
         
        } else {
          data = response.status
        }
 
        
        return {
          value: data,
          type: ResultType.Success,
        }; 
      }

      switch (true) {
        
        case response.status === 400: {
          const errorData = await response.json() as unknown
          console.log("errorData", errorData)
          
          return {
            error: RequestError.badRequest(errorData),  
            type: ResultType.Failure,
          };
         
        }
          case response.status === 404:
 
          return {
            error: RequestError.notfound(),
            type: ResultType.Failure,
          };

        case response.status == 401 :
          if (!config.onRetry) {
            return {
              error: RequestError.unauthorized(),
              type: ResultType.Failure,
            };
          }

          // refresh session
          // session must contain properties needed to update header for
          // new request
          const updatedHeaders = await config.onRetry(headers);
          if (updatedHeaders === undefined) {
            return {
              error: RequestError.unauthorized(),
              type: ResultType.Failure
            };
          }
          const updatedConfig: RequestConfig = {
            ...config,
            headers: updatedHeaders,
            params
          };
          // resend request
          return this.sendRequest(endpointUrl, updatedConfig);
        
          case response.status > 401 && response.status < 500: {
            const errorData = await response.json()
            
            return {
              error: RequestError.unauthorized(errorData),
              type: ResultType.Failure,
            };
          }
        case response.status >= 500 && response.status < 600:
          const errorData = await response.json()
          console.log(errorData)
          return {
            error: RequestError.server(errorData),
            type: ResultType.Failure,
          };
        default:
          return {
            error: RequestError.unexpected(),
            type: ResultType.Failure,
          };
      }
    } catch (error) {
      console.log('sending request error')
      console.log(error)
      const unexpectedError = error as Error 
      if (unexpectedError.name === 'AbortError') {
        console.log(error)
        return {
          error: RequestError.abort(),
          type: ResultType.Failure,
        };
      }
      //console.error(error as Error)
     
      return {
        error: RequestError.addressUnreachable(),
        type: ResultType.Failure,
      };
    }
  }

  private camelToSnakeCase(str: string): string {
    return str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
  }

  private snakeToCamelCase(str: string): string {
    return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
  }
}

export default HTTPClient;
