package com.yet.spring.service;

import at.favre.lib.crypto.bcrypt.BCrypt;
import com.yet.spring.entity.Users;
import com.yet.spring.repository.UsersRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class UsersService {
    @Autowired
    private UsersRepository usersRepository;

    @Transactional
    public void addUser(String login, String password, String role) {
        Users user = new Users();
        user.setLogin(login);

        String hash = BCrypt.withDefaults().hashToString(12, password.toCharArray());
        user.setPasswordHash(hash);
        user.setRole(role);
        usersRepository.save(user);
    }

    @Transactional
    public void updateUser(Users user) {
        if (usersRepository.existsById(user.getId())) {
            usersRepository.save(user);
        }
        else throw new IllegalArgumentException("No user found with id: " + user.getId());
    }

    @Transactional
    public void deleteUser(Users user) {
        if (usersRepository.existsById(user.getId())) {
            usersRepository.delete(user);
        }
        else throw new IllegalArgumentException("No user found with id: " + user.getId());
    }

    @Transactional
    public Optional<Users> getUserBySession(String session) {
        return usersRepository.findBySessionToken(session);
    }

    @Transactional
    private Optional<Users> getUserByLogin(String login) {
        return usersRepository.findByLogin(login);
    }

    @Transactional
    public String login(String login, String password) {
        Optional<Users> userOpt = getUserByLogin(login);

        if (userOpt.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Неверный логин или пароль");
        }

        Users user = userOpt.get();
        if (user.getPasswordHash() == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Неверный логин или пароль");
        }

        BCrypt.Result result = BCrypt.verifyer()
                .verify(password.toCharArray(), user.getPasswordHash());

        if (!result.verified) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Неверный логин или пароль");
        }

        String sessionToken = UUID.randomUUID().toString();
        user.setSessionToken(sessionToken);
        usersRepository.save(user);
        return sessionToken;
    }

    @Transactional
    public List<Users> getAllUsers() {
        return usersRepository.findAll();
    }

    @Transactional
    public void logout(String sessionToken) {
        Optional<Users> user = usersRepository.findBySessionToken(sessionToken);

        if (user.isEmpty()) {
            return;
        }
        user.get().setSessionToken(null);
        usersRepository.save(user.get());
    }
}
