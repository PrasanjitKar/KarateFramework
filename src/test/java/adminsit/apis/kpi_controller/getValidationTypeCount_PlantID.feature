Feature: Get validation type count by plant id

  Scenario: get validation type count using plant id

    * def plant_ID = 513

    Given url 'https://sit-ipf.infinite-uptime.com/web'
    And path '/api/kpis/validation-type-count'
    And param plantId = plant_ID
    And header X-Org-ID = orgId
    And header Authorization = 'Bearer ' + token
    When method get
    Then status 200