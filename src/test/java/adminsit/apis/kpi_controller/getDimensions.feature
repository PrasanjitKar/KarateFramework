Feature: Get kpi dimensions

  Scenario: get kpi dimensions

    Given url 'https://sit-ipf.infinite-uptime.com/web'
    And path '/api/kpis/dimensions'
    And header X-Org-ID = orgId
    And header Authorization = 'Bearer ' + token
    When method get
    Then status 200