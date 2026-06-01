package com.winter.app.security;

import com.winter.app.member.MemberDTO;
import com.winter.app.member.MemberRepository;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.util.Date;

@Component
public class JwtTokenManager {

    @Value("${jwt.accessValidTime}")
    private Long accessValidTime;
    @Value("${jwt.refreshValidTime}")
    private Long refreshValidTime;
    @Value("${jwt.issur}")
    private String issur;
    @Value("${jwt.secretKey}")
    private String secretKey;

    private SecretKey key;
    @Autowired
    private MemberRepository memberRepository;

    @PostConstruct
    public void init(){
        this.key = Keys.hmacShaKeyFor(secretKey.getBytes());
    }

    public String createAccessToken(Authentication authentication){
        return this.createToken(authentication, accessValidTime);
    }

    public String createRefreshToken(Authentication authentication){
        return this.createToken(authentication, refreshValidTime);
    }

    private String createToken(Authentication authentication,Long validTime) {
        return Jwts
                .builder()
                //사용자 ID
                .subject(authentication.getName())
                //추가하고 싶은 정보들
                //.claim()
                //Token을 생성한 시간
                .issuedAt(new Date())
                //Token의 유효시간
                .expiration(new Date(System.currentTimeMillis() + validTime))
                //발급자
                .issuer(issur)
                .signWith(key)
                .compact();
    }

    //Token 검증
    public Authentication getAuthenticationByToken(String token) throws Exception {
        Claims claims = Jwts
                .parser()
                .verifyWith(this.key)
                .build()
                .parseSignedClaims(token)
                .getPayload()
                ;

//        MemberDTO memberDTO = new MemberDTO();
//        memberDTO.setUsername(claims.getSubject());

        UserDetails memberDTO = memberRepository.findById(claims.getSubject()).get();

        Authentication authentication = new UsernamePasswordAuthenticationToken(memberDTO, null, memberDTO.getAuthorities());

        return authentication;
    }

}
