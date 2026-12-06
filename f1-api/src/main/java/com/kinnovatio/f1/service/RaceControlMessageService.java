package com.kinnovatio.f1.service;

import tools.jackson.core.JacksonException;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.databind.node.ArrayNode;
import tools.jackson.databind.node.ObjectNode;
import com.kinnovatio.f1.model.SessionMessage;
import com.kinnovatio.f1.repository.RaceControlMessagesRepository;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import org.jboss.logging.Logger;

import java.time.Instant;
import java.util.*;

@ApplicationScoped
public class RaceControlMessageService {
    private static final Logger LOG = Logger.getLogger(RaceControlMessageService.class);

    @Inject
    RaceControlMessagesRepository raceControlMessagesRepository;

    @Inject
    ObjectMapper objectMapper;

    public ObjectNode getRaceControlMessages() {
        List<SessionMessage> raceControlMessages = raceControlMessagesRepository.getRaceControlMessages();
        ObjectNode root = objectMapper.createObjectNode();
        ArrayNode messages = root.putArray("messages");

        SequencedSet<Integer> sessionIds = new LinkedHashSet<>();
        Instant updatedTimestamp = Instant.EPOCH;

        for (SessionMessage message : raceControlMessages) {
            try {
                messages.add(objectMapper.readTree(message.message()));
                sessionIds.add(message.sessionId());
                if (message.updatedTimestamp().isAfter(updatedTimestamp)) {
                    updatedTimestamp = message.updatedTimestamp();
                }
            } catch (JacksonException e) {
                LOG.warnf("Error parsing the raw race control message into a Json tree structure. Error: %s",
                        e.getMessage());
                throw new RuntimeException(e);
            }
        }

        int sessionId = !sessionIds.isEmpty() ? -1 : sessionIds.getFirst();
        root.put("sessionId", sessionId);
        root.put("updatedTimestamp", updatedTimestamp.toString());

        // If the results set contain more than a single session_id, flag a warning
        if (sessionIds.size() > 1) {
            LOG.warnf("The race control messages contain more than one distinct session id: %s",
                    sessionIds.toString());
        }

        return root;
    }
}