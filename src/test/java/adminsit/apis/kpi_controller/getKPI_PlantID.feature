Feature: Get kpi by plant id

  Scenario: get kpi using plantID

    * def plant_ID = 513

    Given url 'https://sit-ipf.infinite-uptime.com/web'
    And path '/api/kpis'
    And param plantId = plant_ID
    And header X-Org-ID = orgId
    And header Authorization = 'Bearer ' + token
    When method get
    Then status 200

#    * def first = response[0]
#
#    Given path 'users', first.id
#    When method get
#    Then status 200
#
#  Scenario: create a user and then get it by id
#    * def user =
#      """
#      {
#        "name": "Test User",
#        "username": "testuser",
#        "email": "test@user.com",
#        "address": {
#          "street": "Has No Name",
#          "suite": "Apt. 123",
#          "city": "Electri",
#          "zipcode": "54321-6789"
#        }
#      }
#      """
#
#    Given url 'https://jsonplaceholder.typicode.com/users'
#    And request user
#    When method post
#    Then status 201
#
#    * def id = response.id
#    * print 'created id is: ', id
#
#    Given path id
    # When method get
    # Then status 200
    # And match response contains user
  