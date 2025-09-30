export interface ReturnStatus {
    description: string;
    success:boolean;
    failure:boolean;
}

export class ReturnStatus implements ReturnStatus{
    constructor(success:boolean,description:string)
    {
        this.description =description;
		this.success= success;
		this.failure= !success;
    }
}
