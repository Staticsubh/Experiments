package com.jboss.manager.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.jboss.manager.service.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class ApiRestController {
    @Autowired
    private JBossManagerService jbossManager;
    
    @Autowired
    private AthenaGPTService athenaGPT;
    
    @Autowired
    private LogAnalyzerService logAnalyzer;
    
    @PostMapping("/query")
    public ResponseEntity<String> processQuery(@RequestBody String query) {
        try {
            String response = athenaGPT.processQuery(query, logAnalyzer.getLatestLogs());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @PostMapping("/restart")
    public ResponseEntity<Void> restartServer() {
        try {
            jbossManager.restartServer();
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PostMapping("/debug")
    public ResponseEntity<Void> toggleDebug(@RequestBody String packageName) {
        try {
            jbossManager.toggleDebug(packageName);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PostMapping("/proxy")
    public ResponseEntity<Void> setProxy(@RequestBody Map<String, String> proxySettings) {
        try {
            // Implement proxy settings logic
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/logs")
    public ResponseEntity<String> getLogs() {
        try {
            return ResponseEntity.ok(logAnalyzer.getLatestLogs());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/config")
    public ResponseEntity<String> getConfig() {
        try {
            return ResponseEntity.ok(jbossManager.loadConfiguration());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}