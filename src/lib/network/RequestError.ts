export enum RequestErrorKind {
    Unexpected = "Unexpected",
    Unauthorized = "Unauthorized",
    Notfound = "Notfound",
    BadRequest = "BadRequest",
    AddressUnreachable = "Unreachable",
    Server = "Server",
    InvalidURL = "invalidURL",
    Abort = "Abort"
  }

   

export class RequestError extends Error {
    // private _value: RequestErrorData = {
    //   type: RequestErrorType.Unexpected,
    //   value: "Wrong Password",
    // };

    private _kind: RequestErrorKind
    private _errorData?: unknown
    
  
   constructor(kind: RequestErrorKind, msg: string, errorData?: unknown) {
      super()
      this._kind = kind;
      this.message = msg
      this._errorData = errorData
    }

    
  
    static unauthorized(errorData?: unknown): RequestError {
      return new RequestError(RequestErrorKind.Unauthorized,  "An authorization error occured", errorData );
    }
  
    static unexpected(errorData?: unknown): RequestError {
      return new RequestError(RequestErrorKind.Unexpected,  "An unexpected error occurred", errorData);
    }
  

    static badRequest(errorData?: unknown): RequestError {
      return  new RequestError(RequestErrorKind.BadRequest, "Something went wrong. Try again", errorData)
    }
  
    static invalidURL(errorData?: unknown): RequestError {
      return new RequestError(RequestErrorKind.InvalidURL, "An unexpected error occurred. Try again", errorData);
    }
  
    static notfound(errorData?: unknown): RequestError {
      return new RequestError(RequestErrorKind.Notfound, "Page not found", errorData);
    }

    static abort(errorData?: unknown): RequestError {
      return new RequestError(RequestErrorKind.Abort,  "Operation aborted", errorData);
    }
  
    static addressUnreachable(errorData?: unknown): RequestError {
      return new RequestError(RequestErrorKind.AddressUnreachable, "Not connected to network. Please check network settings", errorData);
    }
  
    static server(errorData?: unknown): RequestError {
      return new RequestError(RequestErrorKind.Server, "Server couldn't be reached. Try again later", errorData);
    }
  
    get customMessage(): string {
        return this.message
    }

    
    public set errorMessage(newMsg : string) {
      this.message = newMsg;
    }
    

   errorData<T>(): T | undefined {
      return this._errorData as T
   }

   updateMessageWithValueOfKey<T, K extends keyof T>(key: K) {
    if (this._errorData === undefined) {return}

    let error = this._errorData as T
    if (typeof error[key] !== 'string') return

    this.message = error[key] as string
     
   }
  
    get kind(): RequestErrorKind {
      return this._kind
    }
  }