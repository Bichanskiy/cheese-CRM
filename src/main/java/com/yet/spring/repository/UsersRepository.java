package com.yet.spring.repository;

import com.yet.spring.entity.Users;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UsersRepository extends JpaRepository<Users, Long> {
    Optional<Users> findBySessionToken(String sessionToken);

    Optional<Users> findByLogin(String login);
}
