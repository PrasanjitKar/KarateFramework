function fn() {

  var config = {};
  karate.log('karate.header added here:');
  config.orgId = '901';
  config.token = 'eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJUaWdTUzlleFdjemdtR2dyU1dRc3VBSVNnY0d2LWZUb2xzYjFpQ1A0bXVzIn0.eyJleHAiOjE3Njg4NDYzNTIsImlhdCI6MTc2ODgwMzE2NCwiYXV0aF90aW1lIjoxNzY4ODAzMTUzLCJqdGkiOiI4OWEyZjM2OC1jOThlLTRhMmQtODNlYi02NTcyODFiOGFlNTUiLCJpc3MiOiJodHRwczovL3NpdC1pZGVudGl0eS5pbmZpbml0ZS11cHRpbWUuY29tL3JlYWxtcy9pZGFwIiwic3ViIjoiZjozZmIzOWIwNy1jMGNhLTQwMmEtYmE4Yi05MGU1YmI4OTNmMTM6MTI1NiIsInR5cCI6IkJlYXJlciIsImF6cCI6InByb2Nlc3MtZGFzaGJvYXJkIiwic2Vzc2lvbl9zdGF0ZSI6ImUyNWEyMmVjLTY0MDktNGQ4Mi04NzVmLWQwMmRiYzAyYWIzYSIsImFsbG93ZWQtb3JpZ2lucyI6WyIqIl0sInNjb3BlIjoib3BlbmlkIGVtYWlsIHByb2ZpbGUiLCJzaWQiOiJlMjVhMjJlYy02NDA5LTRkODItODc1Zi1kMDJkYmMwMmFiM2EiLCJlbWFpbF92ZXJpZmllZCI6ZmFsc2UsIm5hbWUiOiJDb3ZhY3Npc19EZXYgQWRtaW4iLCJpZGFwX3JvbGUiOiJST0xFX0FETUlOIiwicHJlZmVycmVkX3VzZXJuYW1lIjoiY292YWNzaXNfYWRtaW5AdGVjaHByZXNjaWVudC5jb20iLCJnaXZlbl9uYW1lIjoiQ292YWNzaXNfRGV2IiwibG9jYWxlIjoiZW4iLCJmYW1pbHlfbmFtZSI6IkFkbWluIiwiZW1haWwiOiJjb3ZhY3Npc19hZG1pbkB0ZWNocHJlc2NpZW50LmNvbSJ9.w-Q0zfhvx5scFSznSZUtm1FNUedXade1NNQ9VgAFAfq4rfgZ3BQr10dGjBGuLviMa0yy_BM5XcB8sJ9ogCAVh-m0E3yLvBLvfsz1qiVaV0zoUGEpGVfxuuji3NFINTFf9RoONOdCKX_5BwpF874BIHF6YdY4cTWaxx7cVDH6nD8vIg-9z0slYGD4wdmlzTjXsk1l246OmvsUaQDiw-Cz5-Zu2DNw8Zp7TwK6oLsi43v_E9EeDwdDR9yO9WEu1JsswKMcMTR-5ytsmF0rI4WociqIbZVerjWOMhtr8yFB-Tra0dx6Xad1pC1HMhZvRQfXnLY5tfvu6v-WcpzslSiQvg';

//  var env = karate.env; // get system property 'karate.env'
//  karate.log('karate.env system property was:', env);
//  if (!env) {
//    env = 'dev';
//  }
//    var config = {
//      env: env,
//      myVarName: 'someValue'
//    }
//    if (env == 'dev') {
//      // customize
//      // e.g. config.foo = 'bar';
//    } else if (env == 'e2e') {
//      // customize
//    }

  return config;
}