package com.guesthub.repository;

import com.guesthub.model.LoginAudit;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface LoginAuditRepository extends MongoRepository<LoginAudit, String> {
}

