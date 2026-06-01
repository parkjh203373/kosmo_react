package com.winter.app.notice;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class NoticeService {

    @Autowired
    private NoticeRepository noticeRepository;

    public List<NoticeDTO> getList() throws Exception {
        return noticeRepository.findAll();
    }

    public NoticeDTO getDetail(Long id) throws Exception {
        Optional<NoticeDTO> result = noticeRepository.findById(id);
        return result.get();
    }

    public NoticeDTO add(NoticeDTO noticeDTO) throws Exception {
        noticeDTO.setCreatedDate(java.time.LocalDateTime.now());
        return noticeRepository.save(noticeDTO);
    }

}
