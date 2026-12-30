package com.wtn.day10.routing;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.context.annotation.Bean;
import reactor.core.publisher.Mono;

@SpringBootApplication
public class GatewayRoutingApplication {
    private static final Logger log = LoggerFactory.getLogger(GatewayRoutingApplication.class);

    public static void main(String[] args) {
        SpringApplication.run(GatewayRoutingApplication.class, args);
    }

    @Bean
    public GlobalFilter loggingGlobalFilter() {
        return (exchange, chain) -> {
            log.info("Gateway Incoming Request -> {} {}",
                    exchange.getRequest().getMethod(),
                    exchange.getRequest().getURI().getPath());
            return chain.filter(exchange).then(Mono.fromRunnable(() ->
                    log.info("Gateway Response Status -> {}", exchange.getResponse().getStatusCode())));
        };
    }
}
