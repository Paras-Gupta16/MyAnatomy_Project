package com.myanatomy.sandboxpro.service;

import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class HelloService {

    private static Map<Integer, List<String>> mapTask = new HashMap<>();

    public void addNewTask(int taskId, String task) {
        mapTask.computeIfAbsent(taskId, k -> new ArrayList<>()).add(task);
    }

    public Object getTask(int taskId) {
        if (!mapTask.containsKey(taskId)) {
            return "TaskId not present";
        }
        return mapTask.get(taskId);
    }

    public String deleteTask(int taskId) {
        if (!mapTask.containsKey(taskId)) {
            return "TaskId not present";
        }
        mapTask.remove(taskId);
        return "Task Deleted";
    }
}