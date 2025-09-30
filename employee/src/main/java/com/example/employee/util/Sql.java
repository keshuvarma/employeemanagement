package com.example.employee.util;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.commons.io.IOUtils;
import org.springframework.core.io.ClassPathResource;

public class Sql {
	
	private static final Logger LOGGER = LogManager.getLogger(Sql.class);
	private final Class<?> clazz;

	public Sql(final Class<?> clazz) {
		this.clazz = clazz;	
	}
	
	public String form(final String filename) {
		return this.form(new ClassPathResource(filename,this.clazz));
	}
	
	private String form(final ClassPathResource classPathResource) {	
		String queryString="";
		try(InputStream is = classPathResource.getInputStream()){
			queryString = IOUtils.toString(is, StandardCharsets.UTF_8);
		}catch(final IOException ex)
		{
			 LOGGER.fatal(ex.getMessage(),ex);
		}
		return queryString;
	}
	
}
