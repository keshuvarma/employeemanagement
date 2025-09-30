package com.example.employee.common.bean;

public class ReturnStatus {

	private String description;
	private final boolean success;
	private final boolean failure;
	public static ReturnStatus ofError(final String description)
	{
		return new ReturnStatus(description,false);
	}
	
	public static ReturnStatus ofSuccess(final String description)
	{
		return new ReturnStatus(description,true);
	}
	
	private  ReturnStatus (final String description,final boolean success ) {
		this.description =description;
		this.success= success;
		this.failure= !success;
	}
}
