package com.winter.app.member;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/member/**")
@AllArgsConstructor
@CrossOrigin(origins = "*")
public class MemberController {
    private MemberService memberService;

    @PostMapping("join")
    public ResponseEntity<?> join(@Valid @RequestBody MemberDTO memberDTO, BindingResult bindingResult) {
        if (bindingResult.hasErrors()) {
            String errorMessage = bindingResult.getFieldErrors().stream()
                    .map(error -> error.getDefaultMessage())
                    .findFirst()
                    .orElse("입력값 검증 실패");
            return ResponseEntity.badRequest().body(Map.of("message", errorMessage));
        }

        try {
            MemberDTO savedMember = memberService.join(memberDTO);
            return ResponseEntity.ok(savedMember);
        } catch (IllegalArgumentException e) {
            if ("DUPLICATE_USERNAME".equals(e.getMessage())) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body(Map.of("message", "이미 존재하는 아이디입니다."));
            }
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("message", "서버 오류가 발생했습니다."));
        }
    }

    @PostMapping("login")
    public ResponseEntity<?> login(@RequestBody MemberDTO memberDTO) {
        try {
            MemberDTO loggedInMember = memberService.login(memberDTO);
            if (loggedInMember != null) {
                return ResponseEntity.ok(loggedInMember);
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("message", "아이디 또는 비밀번호가 잘못되었습니다."));
            }
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("message", "서버 오류가 발생했습니다."));
        }
    }
}
