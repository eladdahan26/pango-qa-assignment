import { BaseApi } from "./BaseApi";
import { APIRequestContext  } from '@playwright/test';
import userData from '../tests/test-data/users.json';

export class loginApi extends BaseApi {

    private loginRequest: string;
    private userDetails: Record<string, any>;
    
    constructor(request: APIRequestContext){
        super(request);

        this.loginRequest = 'http://localhost:5000/login';
        this.userDetails = userData.car[0];
    }

    async loginWithApi(){
        const response = await this.post(this.loginRequest, { username: 'admin', password: 'password' })
        return response;
    }

    async getUserr(){
        const response = await this.get(this.loginRequest)
        return response;
    }
    async startPark(coocis: string){
        const response = await this.postWithC('http://localhost:5000/start', {
        car_plate: "75878599",
        vehicle_type_id: 1,
        slot: "A1",
        image: "(binary)",
        submit: "Start Parking"
        }, coocis)
        return response;
    }
}