package com.myanatomy.sandboxpro.controller;

import com.myanatomy.sandboxpro.service.HelloService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/app")
@CrossOrigin(origins = "http://localhost:3000")
public class HelloController {

    @Autowired
    private HelloService helloService;

    @GetMapping("/hello")
    public String hello() {
        return "Hello from Note Taking App";
    }

    @PostMapping("/add/task")
    public String addNewTask(@RequestParam int taskId, @RequestParam String task) {
        helloService.addNewTask(taskId, task);
        return "Task Added";
    }

    @GetMapping("/get/task")
    public Object getTask(@RequestParam int taskId) {
        return helloService.getTask(taskId);
    }

    @DeleteMapping("/delete/task")
    public String deleteTask(@RequestParam int taskId) {
        return helloService.deleteTask(taskId);
    }
}