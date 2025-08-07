import { APIRequestContext  } from '@playwright/test';
import { url } from 'inspector';

export class BaseApi {
  
  protected request: APIRequestContext;
    
  constructor(request: APIRequestContext) {
    this.request = request;
  };

  async get(url: string, headers = {}) {
    const response = await this.request.get(url, { 
    });
    return response;
  };

  async post(url: string, dataRequest: Record<string, any>){
    const response = await this.request.post(url, {
      data: dataRequest
   });
    return response;
  };

  async postWithC(url: string, dataRequest: Record<string, any>, sessionCookie: string) {
  const headers = {
    'Cookie': sessionCookie
  };

  const response = await this.request.post(url, {
    data: dataRequest,
    headers: headers,
  });

  return response;
}

  async put(url: string, dataRequest: Record<string, any>, key: string, value: string){
    const response = await this.request.put(url, {
      data: dataRequest,
      headers: {[key]: value}
    });
    return response;
  };

  async delete(url: string, key: string, value: string){
    const response =await this.request.delete(url, {
      headers: {[key]: value}
    });
    return response;
  };


};