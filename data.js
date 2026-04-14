

 [
  {
    "id": "8b9f061e8261e87ff6280c5735c595bb",
    "value": {
      "actionRequests": [
        {
          "name": "refund",
          "args": {
            "emails": [
              "rahul.sharma@gmail.com",
              "anita.verma@gmail.com",
              "priya.singh@gmail.com"
            ]
          },
          "description": "Refund pending approval\n\nTool: refund\nArgs: {\n  \"emails\": [\n    \"rahul.sharma@gmail.com\",\n    \"anita.verma@gmail.com\",\n    \"priya.singh@gmail.com\"\n  ]\n}"
        }
      ],
      "reviewConfigs": [
        {
          "actionName": "refund",
          "allowedDecisions": [
            "approve",
            "edit",
            "reject"
          ]
        }
      ]
    }
  }
]

`Refund pending approval

Tool:refund
Args:{"emails":["rahul.sharma@gmail.com","anita.verma@gmail.com","priya.singh@gmail.com"]}

Choose
1.approve
2.reject

`

const obj={
  resume:{
    interruptId:{decisions:[{type:"approved"}]}
  }
}

resume[interrupt.id]={decisions:[{type:"approved"}]}