Feature: Get kpi by ID

  Scenario: get kpi using ID

    * def id = 87

    Given url 'https://sit-ipf.infinite-uptime.com/web'
    And path '/api/kpis/' + id
    And header X-Org-ID = orgId
    And header Authorization = 'Bearer ' + token
    When method get
    Then status 200