package com.winter.app.member;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

@Getter
@Setter
@ToString
@Entity
@Table(name = "tb_users")
public class MemberDTO implements UserDetails {
    @Id
    @NotBlank(message = "아이디는 필수 입력 항목입니다.")
    private String username;

    @Column
    @NotBlank(message = "비밀번호는 필수 입력 항목입니다.")
    private String password;

    @Transient
    private String passwordCheck;

    @Column
    @NotBlank(message = "이름은 필수 입력 항목입니다.")
    private String name;

    @Column
    @NotBlank(message = "이메일은 필수 입력 항목입니다.")
    @Email(message = "올바른 이메일 형식이어야 합니다.")
    private String email;

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}
