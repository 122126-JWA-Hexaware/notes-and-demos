package com.revature.utility;

// This class will not exist in your project, it's just used to seed some data like users in the event
// We don't have any so I can actually log in.

import com.revature.models.User;
import com.revature.repos.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

@Component // Tells spring this is a bean and needs to be managed
public class DataSeeder implements CommandLineRunner {

    private final UserRepository users;

    @Autowired
    public DataSeeder(UserRepository users) {
        this.users = users;
    }

    // This run the run function right after the application starts to help us seed our DB

    @Override
    public void run(String... args) throws Exception {

        // Check current count of users, if there are some, we skip this, otherwise seed data
        if (users.count() > 0){
            return;
        }

        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        // Otherwise add in a user so we can actually log in
        User alice = new User("alice", encoder.encode("password123"));
        User bob = new User("bob", encoder.encode("password123"));

        users.save(alice);
        users.save(bob);
    }
}
