package com.winter.app.notice;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notice/**")
@AllArgsConstructor
@CrossOrigin(origins = "*")
public class NoticeController {

    private NoticeService noticeService;

    @GetMapping("list")
    public List<NoticeDTO> list() throws Exception{
        return noticeService.getList();
    }

    @GetMapping("detail/{id}")
    public NoticeDTO detail(@PathVariable(name = "id") Long id) throws Exception{
        return noticeService.getDetail(id);
    }

    @PostMapping("add")
    public NoticeDTO add(@RequestBody NoticeDTO noticeDTO) throws Exception {
        return noticeService.add(noticeDTO);
    }

}
