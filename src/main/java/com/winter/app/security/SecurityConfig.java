package com.winter.app.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired
    private JwtTokenManager jwtTokenManager;
    @Autowired
    private AuthenticationConfiguration authenticationConfiguration;

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity security) throws Exception {
        security
                .cors((cors) -> cors.disable())
                .csrf((csrf) -> csrf.disable())
                .authorizeHttpRequests((a) -> {
                    a
                            .requestMatchers("/notice/list").authenticated()
                            .requestMatchers("/notice/add").hasRole("ADMIN")
                            .anyRequest().permitAll()
                    ;
                })

                .formLogin((f) -> f.disable())
                .logout((logout) -> {
                })
                .sessionManagement((s) -> {
                    s.sessionCreationPolicy(SessionCreationPolicy.STATELESS);
                })
                .httpBasic((h) -> h.disable())
                .addFilter(new JwtAuthenticationFilter(authenticationConfiguration.getAuthenticationManager(), jwtTokenManager))
                .addFilter(new JwtLoginFilter(authenticationConfiguration.getAuthenticationManager(), jwtTokenManager))
        ;

        return security.build();
    }

}