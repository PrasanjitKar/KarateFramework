package adminsit.apis;

import com.intuit.karate.junit5.Karate;

class UsersRunner {

    @Karate.Test
    Karate runAllFeatures() {
        return Karate.run("classpath:adminsit/apis");
    }

//    To run specific feature
//    @Karate.Test
//    Karate testUsers() {
//        return Karate.run("getKPI_ID").relativeTo(getClass());
//    }

}
