package com.jboss.manager.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Value;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.concurrent.TimeUnit;

@Service
public class JBossManagerService {
    private static final Logger logger = LoggerFactory.getLogger(JBossManagerService.class);
    
    @Value("${jboss.home}")
    private String jbossHome;
    
    public String loadConfiguration() throws IOException {
        if (jbossHome == null || jbossHome.isEmpty()) {
            throw new IOException("JBOSS_HOME environment variable not set");
        }
        
        Path configFile = Paths.get(jbossHome, "standalone", "configuration", "standalone.xml");
        if (!Files.exists(configFile)) {
            throw new IOException("JBoss configuration file not found at: " + configFile);
        }
        
        return new String(Files.readAllBytes(configFile));
    }
    
    public void toggleDebug(String packageName) throws IOException {
        if (jbossHome == null || jbossHome.isEmpty()) {
            throw new IOException("JBOSS_HOME environment variable not set");
        }
        
        Path configFile = Paths.get(jbossHome, "standalone", "configuration", "standalone.xml");
        if (!Files.exists(configFile)) {
            throw new IOException("JBoss configuration file not found at: " + configFile);
        }
        
        String content = new String(Files.readAllBytes(configFile));
        String newContent = content.replace("</subsystem>", 
            String.format("<logger category=\"%s\">\n" +
                         "    <level name=\"DEBUG\"/>\n" +
                         "</logger>\n" +
                         "</subsystem>", packageName));
        
        Files.write(configFile, newContent.getBytes());
        logger.info("Enabled debug logging for package: {}", packageName);
    }
    
    public void restartServer() throws IOException, InterruptedException {
        if (jbossHome == null || jbossHome.isEmpty()) {
            throw new IOException("JBOSS_HOME environment variable not set");
        }
        
        // Stop JBoss
        ProcessBuilder stopBuilder = new ProcessBuilder(jbossHome + "/bin/jboss-cli.sh", "--connect", "command=:shutdown");
        stopBuilder.inheritIO();
        Process stopProcess = stopBuilder.start();
        stopProcess.waitFor(30, TimeUnit.SECONDS);
        
        // Start JBoss
        ProcessBuilder startBuilder = new ProcessBuilder(jbossHome + "/bin/standalone.sh");
        startBuilder.inheritIO();
        startBuilder.start();
        
        logger.info("JBoss server restarted successfully");
    }
    
    public String getLatestLogs() throws IOException {
        if (jbossHome == null || jbossHome.isEmpty()) {
            throw new IOException("JBOSS_HOME environment variable not set");
        }
        
        File logDir = new File(jbossHome + "/standalone/log");
        File[] logFiles = logDir.listFiles((dir, name) -> name.endsWith(".log"));
        
        if (logFiles == null || logFiles.length == 0) {
            throw new IOException("No log files found in: " + logDir);
        }
        
        StringBuilder logs = new StringBuilder();
        for (File logFile : logFiles) {
            logs.append(new String(Files.readAllBytes(logFile.toPath()))).append("\n");
        }
        
        return logs.toString();
    }
}