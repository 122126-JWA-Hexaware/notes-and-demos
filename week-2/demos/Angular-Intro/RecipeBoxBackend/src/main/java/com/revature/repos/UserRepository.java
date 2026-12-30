package com.revature.repos;

import com.revature.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // Spring Data JPA will build the impl for this interface using hibernate
    // We don't have to do anything else if we don't want and this is enough to have CRUD functionality

    Optional<User> findByUsername(String username);
    // Spring Data JPA will build the impl from this method based on method name, input args and the User class and
    // allow us to find a user by the username and not just by Id.
}
