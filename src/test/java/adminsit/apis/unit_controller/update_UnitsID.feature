Feature: Get units by ID

  Scenario: get units using ID

    * def unitID = 83
    * def requestBody = read('classpath:testData/units/updateUnits.json')

    Given url 'https://sit-ipf.infinite-uptime.com/web'
    And path '/api/units/' + unitID
    And header X-Org-ID = orgId
    And header Authorization = 'Bearer ' + token
    And request requestBody
    When method get
    Then status 200