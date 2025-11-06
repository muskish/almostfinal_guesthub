package com.guesthub.repository;

import com.guesthub.model.RegistrationAudit;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface RegistrationAuditRepository extends MongoRepository<RegistrationAudit, String> {
}

