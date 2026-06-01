package com.winter.app.member;

import lombok.AllArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
@AllArgsConstructor
public class MemberService implements UserDetailsService {
    private MemberRepository memberRepository;
    private PasswordEncoder passwordEncoder;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return memberRepository.findById(username).orElse(null);
    }

    public MemberDTO join(MemberDTO memberDTO) throws Exception {
        if (memberRepository.existsById(memberDTO.getUsername())) {
            throw new IllegalArgumentException("DUPLICATE_USERNAME");
        }
        memberDTO.setPassword(passwordEncoder.encode(memberDTO.getPassword()));
        return memberRepository.save(memberDTO);
    }

    public MemberDTO login(MemberDTO memberDTO) throws Exception {
        Optional<MemberDTO> optionalMember = memberRepository.findById(memberDTO.getUsername());
        if (optionalMember.isPresent()) {
            MemberDTO dbMember = optionalMember.get();
            if (passwordEncoder.matches(memberDTO.getPassword(), dbMember.getPassword())) {
                return dbMember;
            }
        }
        return null;
    }
}
