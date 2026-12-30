package com.wtn.day06.ex1.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI studentManagementOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Student Management REST API")
                        .description("Interactive API documentation powered by Springdoc OpenAPI 3")
                        .version("1.0.0")
                        .contact(new Contact().name("WTN Full-Stack Lab").email("support@wtn-lab.edu"))
                        .license(new License().name("MIT License").url("https://opensource.org/licenses/MIT")));
    }
}
