
        export type ParaphraseLevel = 0 | 1 | 2;

        export type ParaphraseVariant = {
          level: ParaphraseLevel;
          label: string;
          text: string;
          ai_score: number;
          prediction: 0 | 1;
        };

        export type ParaphraseSample = {
          id: string;
          title: string;
          source: string;
          variants: ParaphraseVariant[];
        };

        export const paraphraseSamples: ParaphraseSample[] =
        [
  {
    "id": "10987",
    "title": "Why are models of our solar system always shown with the planets rotating the sun in a 2D plane ? I 've never known whether this was actually how the planets rotated or if they actually rotate around the sun in different 3 - directional planes . Explain like I'm five.",
    "source": "reddit_eli5",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "It's actually a bit more complicated than that. The planets in our solar system do not all rotate around the sun in the same plane. In fact, they each have their own orbits that are slightly tilted relative to each other. However, when we draw or make models of the solar system, we often simplify things by showing the orbits of the planets as flat, circular paths in a single plane. This is because it can be easier to understand and visualize the relationships between the planets in this way. Another reason we might show the solar system this way is that it's a more accurate representation of what we see from Earth. When we look up at the sky, the planets seem to move across the sky in roughly the same plane. This plane is called the ecliptic plane, and it's the plane of Earth's orbit around the sun. It's important to keep in mind that these simplified representations are not meant to be completely accurate, but rather they help us to understand the basic principles of how the solar system works.",
        "ai_score": 0.9998676180839539,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "It's actually somewhat more complicated than that. The planets in our solar system do not all revolve around the sun in the same plane. In fact, each has its own orbit that is slightly tilted relative to the others. However, when we illustrate or create models of the solar system, we frequently simplify things by depicting the planets' orbits as flat, circular paths within a single plane. This is because it can be simpler to understand and visualize the relationships between the planets this way. Another reason we might depict the solar system this way is that it's a more accurate depiction of what we observe from Earth. When we look up at the sky, the planets appear to travel across the sky in approximately the same plane. This plane is known as the ecliptic plane, and it's the plane of Earth's orbit around the sun. It's important to remember that these simplified depictions are not intended to be entirely accurate, but instead help us understand the fundamental principles of how the solar system functions.",
        "ai_score": 0.9997453689575195,
        "prediction": 1
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "The real arrangement of the solar system is slightly more complicated. Each planet follows its own orbit around the sun, and those orbits have small differences in their inclination relative to one another. They don't all occupy exactly the same plane. Most illustrations and models gloss over that detail, drawing the planets' orbits as circular, flat paths sharing a common plane. Arranging everything this way makes the relationships between the planets much easier to picture and understand. It also does a better job of representing how things appear from our position on Earth. Watch the planets moving across the night sky and you'll notice that they appear to follow roughly the same plane. We call this the ecliptic plane, which corresponds to the plane along which Earth orbits the sun. Solar system diagrams aren't intended to capture every detail with perfect accuracy. Their purpose is to simplify things enough for us to understand the fundamental workings of the solar system.",
        "ai_score": 0.00040299055399373174,
        "prediction": 0
      }
    ]
  },
  {
    "id": "10009",
    "title": "How does a turbocharger in a car work ? I know a bit about cars and how they work , but turbos are very foreign to me . Could someone explain how it is they work , in basic terms ? Explain like I'm five.",
    "source": "reddit_eli5",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "A turbocharger is a device that is used to boost the power of an internal combustion engine. It does this by forcing more air into the engine, which allows it to burn more fuel and produce more power. Here's how it works: The turbocharger has a small turbine that is attached to a shaft. This turbine is powered by the exhaust gases that are produced by the engine. The turbine is connected to a compressor, which is a device that takes in air and compresses it, making it denser. The compressed air is then sent through a pipe and into the engine's combustion chamber, where it is mixed with fuel and burned to create power. The more air that is forced into the engine, the more fuel it can burn, and the more power it can produce. This is why a turbocharged engine can produce more power than a similar engine without a turbo. Overall, a turbocharger helps an engine produce more power by forcing more air into it, which allows it to burn more fuel and create more power.",
        "ai_score": 0.9952661991119385,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "A turbocharger is a device used to increase the power of an internal combustion engine. It accomplishes this by pushing more air into the engine, allowing it to burn more fuel and generate more power. Here's how it functions: The turbocharger contains a small turbine connected to a shaft. This turbine is driven by the exhaust gases generated by the engine. The turbine is attached to a compressor, which is a device that draws in air and compresses it, making it more dense. The compressed air is then directed through a pipe into the engine's combustion chamber, where it is combined with fuel and burned to generate power. The more air that is pushed into the engine, the more fuel it can burn, and the more power it can generate. This explains why a turbocharged engine can generate more power than a comparable engine without a turbo. Overall, a turbocharger enables an engine to generate more power by pushing more air into it, allowing it to burn more fuel and produce more power.",
        "ai_score": 0.039247237145900726,
        "prediction": 0
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "Getting extra power out of an internal combustion engine is what a turbocharger is designed to do. The basic principle is to push additional air into the engine so it can burn a greater quantity of fuel. Inside the turbocharger is a small turbine mounted on a shaft. Exhaust gases coming from the engine drive that turbine, which is linked to a compressor. The compressor draws in air and squeezes it together, increasing its density. A pipe then carries that compressed air into the engine's combustion chamber. Once inside, the air combines with fuel, and burning that mixture generates power. Increasing the amount of air entering the engine means more fuel can be burned, resulting in greater power output. That's how an engine equipped with a turbocharger manages to outperform a comparable engine without one. Essentially, supplying the engine with additional air gives it the ability to burn extra fuel and generate more power.",
        "ai_score": 0.0015944632468745112,
        "prediction": 0
      }
    ]
  },
  {
    "id": "10734",
    "title": "I 'm Canadian . Please explain like I 'm 5 , the difference between republicans and democrats . Using Ronny as a republican , and Denny as a democrat . Explain like I'm five.",
    "source": "reddit_eli5",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "Sure! Ronny is a republican and Denny is a democrat. Republicans and Democrats are two different political parties in the United States. A political party is a group of people who have similar ideas about how the government should work. Ronny and Denny might have different ideas about how to solve problems in their country. For example, Ronny might think that it's important to lower taxes, while Denny might think that it's important to spend more money on schools and hospitals. Both Ronny and Denny want what they believe is best for their country, but they might disagree on how to achieve it. That's why they belong to different political parties. I hope that helps! Is there anything else you would like to know?",
        "ai_score": 0.9999470114707947,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "Of course! Ronny is a republican and Denny is a democrat. Republicans and Democrats are two distinct political parties in the United States. A political party is a group of individuals who share similar ideas about how the government should function. Ronny and Denny may have different opinions about how to solve problems in their country. For instance, Ronny might believe that it's important to reduce taxes, while Denny might believe that it's important to spend more money on schools and hospitals. Both Ronny and Denny want what they consider best for their country, but they may disagree on how to accomplish it. That's why they are members of different political parties. I hope that helps! Is there anything else you would like to learn?",
        "ai_score": 0.999875009059906,
        "prediction": 1
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "Ronny and Denny belong to different political parties in the United States. Ronny is a Republican, while Denny is a Democrat. Basically, a political party brings together people who share similar views on how the government should operate. These two people could have very different approaches to dealing with the country's problems. Ronny, for instance, could favor reducing taxes, whereas Denny could support putting more money into education and hospitals. They both want what's best for their country in their own eyes. Where they differ is in how they think the country should get there, which explains their different political affiliations. Hopefully, that clears things up! Anything else you're curious about?",
        "ai_score": 0.0005668720114044845,
        "prediction": 0
      }
    ]
  },
  {
    "id": "12360",
    "title": "First time investing in real-estate, looks decent?",
    "source": "finance",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "It is always a good idea to do your due diligence before investing in real estate. This includes researching the property and the market, as well as consulting with professionals such as a real estate agent, a lawyer, and a financial advisor.Here are a few things you should consider when evaluating a potential real estate investment:Location: Look for properties in areas with strong rental demand, good schools, and low crime rates.Condition: Consider the condition of the property and the cost of any necessary repairs or renovations.Financials: Make sure you understand the property's financial performance, including its rental income, expenses, and cash flow.Future potential: Look for properties with the potential for appreciation or that can be developed or renovated to increase their value.Risks: Be aware of any risks associated with the property, such as environmental issues or zoning changes.It is also important to have a clear investment strategy and to diversify your portfolio to spread risk. Investing in real estate can be a good way to generate passive income and build wealth over time, but it is not without risk.",
        "ai_score": 0.9999969005584717,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "It is always wise to conduct your due diligence before investing in real estate. This involves researching the property and market, along with consulting professionals such as a real estate agent, lawyer, and financial advisor. Here are some factors you should think about when assessing a potential real estate investment: Location: Seek properties in neighborhoods with strong rental demand, quality schools, and low crime rates. Condition: Evaluate the property's condition and the expenses of any required repairs or renovations. Financials: Ensure you understand the property's financial performance, including rental income, expenses, and cash flow. Future potential: Search for properties that may appreciate in value or can be developed or renovated to increase their worth. Risks: Be mindful of any risks related to the property, including environmental concerns or zoning changes. It is also essential to have a clear investment strategy and diversify your portfolio to distribute risk. Real estate investing can be an effective way to earn passive income and build wealth over time, but it also involves risks.",
        "ai_score": 0.9998131394386292,
        "prediction": 1
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "Before putting money into real estate, take time to research the property and the surrounding market. It's also worth speaking with professionals, including a real estate agent, attorney, and financial advisor. When looking at a potential investment, pay attention to a few key areas. Location: Focus on neighborhoods with strong rental demand, quality schools, and low crime rates. Property condition: Check the building's current condition and estimate the cost of repairs or renovations it needs. Financial performance: Review the rental income, operating expenses, and cash flow to understand how well the property performs financially. Growth potential: Consider whether the property could increase in value or benefit from future development or renovations. Risks: Look into possible problems, including environmental concerns and changes to zoning regulations. You should also establish a clear investment plan and diversify your portfolio to avoid putting too much risk in one place. Real estate can provide passive income and help build long-term wealth, but it still comes with financial risks.",
        "ai_score": 0.9996600151062012,
        "prediction": 1
      }
    ]
  },
  {
    "id": "12156",
    "title": "Stock market order execution",
    "source": "finance",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "In the stock market, an order execution is the process of carrying out a trade of a security, such as a stock or bond. When you place an order to buy or sell a security, the order is transmitted to a stock exchange or other trading venue, where it is matched with an opposing order from another party. The order execution process involves several steps, including:Receiving the order: The order is received by a broker, trading platform, or other intermediary, who then transmits it to the relevant exchange or trading venue.Matching the order: The exchange or trading venue matches the order with an opposing order from another party. This can be done through a process called \"auction matching,\" in which the exchange selects the best available price for the order, or through an \"electronic matching\" process, in which the orders are automatically matched by a computer system.Executing the trade: Once the order is matched, the trade is executed, and the securities are transferred from the seller to the buyer. The price at which the trade is executed is known as the \"execution price.\"Confirming the trade: After the trade is executed, the broker or intermediary sends a confirmation to the buyer and seller, detailing the terms of the trade, including the execution price, the number of shares traded, and any applicable fees or commissions.It's important to note that the speed of order execution can vary depending on a variety of factors, including the type of order, the liquidity of the security being traded, and the trading venue. In some cases, orders may be executed almost instantly, while in other cases, it may take longer to find an opposing order to match with.",
        "ai_score": 0.9999769330024719,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "In the stock market, order execution is the process of completing a trade of a security, such as a stock or bond. When you submit an order to buy or sell a security, the order is sent to a stock exchange or another trading venue, where it is matched with an opposing order from another party. The order execution process includes several steps, including: Receiving the order: The order is received by a broker, trading platform, or another intermediary, who then forwards it to the appropriate exchange or trading venue. Matching the order: The exchange or trading venue pairs the order with an opposing order from another party. This can be accomplished through a process known as \"auction matching,\" in which the exchange chooses the best available price for the order, or through an \"electronic matching\" process, in which a computer system automatically matches the orders. Executing the trade: Once the order has been matched, the trade is carried out, and the securities are transferred from the seller to the buyer. The price at which the trade is completed is called the \"execution price.\" Confirming the trade: After the trade has been executed, the broker or intermediary provides a confirmation to the buyer and seller, outlining the terms of the trade, including the execution price, the number of shares traded, and any applicable fees or commissions. It is important to note that the speed of order execution can differ depending on several factors, including the order type, the liquidity of the security being traded, and the trading venue. In some situations, orders may be executed nearly instantly, while in others, finding an opposing order to match with may take longer.",
        "ai_score": 0.9998984932899475,
        "prediction": 1
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "Order execution is what happens when a trade involving a security, like a bond or stock, is carried out. Submitting a buy or sell order starts a process that involves sending your instructions to an exchange or another trading venue and finding someone on the opposite side of the transaction. First, a broker, trading platform, or similar intermediary receives your order and routes it to the appropriate venue. The venue then looks for a corresponding order from another market participant. One way of doing this is through auction matching, where the exchange determines the best available price for your order. Another approach is electronic matching, which relies on a computer system to pair orders automatically. Once a match has been established, the transaction goes through and ownership of the securities passes from the seller to the buyer. The amount paid per security in that transaction is called the execution price. Afterward, the intermediary or broker provides both parties with confirmation of the trade. That confirmation specifies the execution price, how many shares changed hands, and any commissions or fees that apply. How quickly all of this happens depends on the kind of order submitted, how liquid the security is, and which trading venue handles the transaction. Some orders go through practically immediately. Others sit around longer while the venue looks for a suitable order on the opposite side.",
        "ai_score": 0.09121137857437134,
        "prediction": 0
      }
    ]
  },
  {
    "id": "12296",
    "title": "Credit card expenses showing as Liabilities in QuickBooks",
    "source": "finance",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "In QuickBooks, credit card expenses are typically recorded as liabilities. When you make a purchase with a credit card, you are borrowing money from the credit card company and incurring a liability that you will need to pay back at a later date.To record a credit card expense in QuickBooks, you will need to follow these steps:Go to the \"Banking\" menu and select \"Enter Credit Card Charges.\"Select the credit card account that you used to make the purchase.Enter the date of the purchase, the vendor or supplier, and the amount of the purchase.Select the expense account that is appropriate for the purchase. For example, if you are recording a purchase for office supplies, you might select the \"Office Supplies\" expense account.Enter any additional details about the purchase, such as a description or reference number.Click \"Save and Close\" to record the credit card expense in QuickBooks.It's important to note that recording credit card expenses as liabilities in QuickBooks does not mean that you have automatically paid off the credit card balance. To pay off the credit card balance, you will need to record a payment to the credit card company. This can be done by going to the \"Banking\" menu and selecting \"Make a Credit Card Payment.\"",
        "ai_score": 0.9999244213104248,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "In QuickBooks, credit card expenses are generally recorded as liabilities. When you purchase something using a credit card, you are borrowing funds from the credit card company and creating a liability that you will need to repay at a later date. To enter a credit card expense in QuickBooks, you will need to follow these steps: Navigate to the \"Banking\" menu and choose \"Enter Credit Card Charges.\" Select the credit card account you used to complete the purchase. Enter the purchase date, the vendor or supplier, and the purchase amount. Choose the expense account that is suitable for the purchase. For instance, if you are recording a purchase of office supplies, you might choose the \"Office Supplies\" expense account. Provide any additional information about the purchase, such as a description or reference number. Click \"Save and Close\" to enter the credit card expense in QuickBooks. It is important to understand that recording credit card expenses as liabilities in QuickBooks does not mean you have automatically repaid the credit card balance. To repay the credit card balance, you will need to record a payment made to the credit card company. This can be accomplished by navigating to the \"Banking\" menu and choosing \"Make a Credit Card Payment.\"",
        "ai_score": 0.999614953994751,
        "prediction": 1
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "Buying something with a credit card creates a debt because you're effectively borrowing from the card issuer. That's why credit card expenses are normally entered as liabilities in QuickBooks. To enter a purchase, open the \"Banking\" menu and choose \"Enter Credit Card Charges.\" Pick the account associated with the card you paid with. Fill in the transaction date, the name of the vendor or supplier, and how much you spent. You'll then need to assign the purchase to the relevant expense account. A stationery purchase, for instance, could go under \"Office Supplies.\" Add any other relevant transaction information, including a reference number or description, and finish by clicking \"Save and Close.\" That records the expense, but it doesn't mean you've settled the outstanding debt on your credit card. Repaying the card issuer requires a separate payment entry in QuickBooks. When you're ready to record that payment, return to the \"Banking\" menu and choose \"Make a Credit Card Payment.\"",
        "ai_score": 0.005849818233400583,
        "prediction": 0
      }
    ]
  },
  {
    "id": "12617",
    "title": "Q. What can cause panic attacks?Hi doctor,I have been having panic attacks for the past 13 years. I have been to the hospital on multiple occasions and have been diagnosed with anxiety attacks every time. I have had EKGs and blood work done. All the reports are fine. Sometimes, I am having multiple panic attacks in a day and also I am getting these every day. Any help would be greatly appreciated. Thank you.",
    "source": "medicine",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "There are several potential causes of panic attacks, including: Genetics: Panic attacks can run in families, suggesting that there may be a genetic component. Stress: Stressful life events, such as a death in the family, a divorce, or a job loss, can trigger panic attacks. Trauma: Past trauma, such as abuse or a major accident, can also cause panic attacks. Medical conditions: Certain medical conditions, such as hyperthyroidism or heart disease, can cause symptoms that are similar to panic attacks. Substance abuse: Substance abuse, particularly the use of stimulants such as caffeine or amphetamines, can cause panic attacks. Other mental health conditions: Panic attacks can also be a symptom of other mental health conditions, such as anxiety disorders or depression. It is important to work with a mental health professional to determine the specific cause of your panic attacks and develop a treatment plan. Treatment options may include therapy, medication, or a combination of both.",
        "ai_score": 0.9998891353607178,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "There are various possible causes of panic attacks, including: Genetics: Panic attacks can occur within families, indicating that there may be a genetic component. Stress: Stressful life experiences, such as a death in the family, a divorce, or losing a job, can trigger panic attacks. Trauma: Previous trauma, such as abuse or a serious accident, can also lead to panic attacks. Medical conditions: Certain health conditions, such as hyperthyroidism or heart disease, can produce symptoms resembling panic attacks. Substance abuse: Substance abuse, especially the use of stimulants such as caffeine or amphetamines, can trigger panic attacks. Other mental health conditions: Panic attacks may also be a symptom of other mental health conditions, such as anxiety disorders or depression. It is important to collaborate with a mental health professional to identify the specific cause of your panic attacks and establish a treatment plan. Treatment options may involve therapy, medication, or a combination of the two.",
        "ai_score": 0.9997258186340332,
        "prediction": 1
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "Panic attacks can develop for quite different reasons. For some people, genetics could play a role, since panic attacks sometimes occur among multiple members of the same family. Difficult life experiences can also set them off. Losing a loved one, going through a divorce, or losing your job are examples of stressful events that can trigger an attack. Previous traumatic experiences, including abuse or a serious accident, can contribute as well. Physical health is another factor to consider. Conditions like heart disease and hyperthyroidism can produce symptoms resembling those of a panic attack. Substance abuse can trigger attacks, particularly when stimulants like caffeine or amphetamines are involved. Panic attacks can also occur alongside other mental health problems, including depression and anxiety disorders. Working with a mental health professional can help you understand what's behind your particular attacks and establish a suitable treatment plan. That could involve therapy, medication, or both approaches together.",
        "ai_score": 0.8392243385314941,
        "prediction": 1
      }
    ]
  },
  {
    "id": "12569",
    "title": "Is there any medicine in Ayurveda to completely cure nephrotic syndrome?Is there any medicine for nefrotics syndrome in ayurveda to cure it comletely? can it reoccur again? My child 2.5 years now was suffering from this syndrome last year. was cured that time. But there are chances for relapse & no medicine in allopathy which can rule out the same in allopathy. So I wanted to know that is there anything in ayurvedy or homeopathy to rule out the same completely My mail id is YYYY@YYYY",
    "source": "medicine",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "Nephrotic syndrome is a medical condition that affects the kidneys and can cause protein to leak from the kidneys into the urine. It can be caused by a variety of underlying conditions, such as kidney damage, inflammation, or immune system disorders. In Ayurveda, nephrotic syndrome is known as \"Mutraghata\" and is believed to be caused by an imbalance of the three doshas (vata, pitta, and kapha) in the body. Ayurvedic treatment for nephrotic syndrome typically involves the use of herbs, dietary changes, and lifestyle modifications to address the underlying imbalances and support kidney function. Some common herbs used in Ayurvedic treatment of nephrotic syndrome include Gokshura, Varun, Punarnava, and Shirish. It is important to note that Ayurvedic treatment is not a substitute for conventional medical treatment and should be used in conjunction with, not instead of, standard medical care. If your child has been diagnosed with nephrotic syndrome, it is important to work closely with a qualified healthcare provider to determine the best course of treatment. As for the question of whether nephrotic syndrome can be completely cured, the answer is not straightforward. In some cases, nephrotic syndrome can be effectively managed and the symptoms controlled with appropriate treatment. However, in other cases, the condition may recur or persist despite treatment. The likelihood of a complete cure and the risk of relapse can depend on a variety of factors, including the underlying cause of the condition, the severity of the kidney damage, and the individual's response to treatment. It is important to work closely with your healthcare provider to determine the most appropriate treatment plan for your child and to monitor their progress. If you have any concerns or questions about your child's condition or treatment, it is important to discuss them with your healthcare provider.",
        "ai_score": 0.9999997019767761,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "Nephrotic syndrome is a medical condition affecting the kidneys that can cause protein to leak from the kidneys into the urine. It may result from various underlying conditions, such as kidney damage, inflammation, or immune system disorders. In Ayurveda, nephrotic syndrome is referred to as \"Mutraghata\" and is thought to result from an imbalance of the three doshas (vata, pitta, and kapha) within the body. Ayurvedic treatment for nephrotic syndrome generally involves using herbs, dietary adjustments, and lifestyle changes to address the underlying imbalances and promote kidney function. Some commonly used herbs in the Ayurvedic treatment of nephrotic syndrome include Gokshura, Varun, Punarnava, and Shirish. It is important to recognize that Ayurvedic treatment is not a replacement for conventional medical treatment and should be used alongside, rather than instead of, standard medical care. If your child has received a diagnosis of nephrotic syndrome, it is important to work closely with a qualified healthcare provider to identify the best course of treatment. Regarding the question of whether nephrotic syndrome can be fully cured, the answer is not simple. In certain cases, nephrotic syndrome can be successfully managed and its symptoms controlled with suitable treatment. However, in other instances, the condition may return or continue despite treatment. The chances of a complete cure and the risk of relapse may depend on several factors, including the underlying cause of the condition, the extent of the kidney damage, and the individual's response to treatment. It is important to collaborate closely with your healthcare provider to identify the most suitable treatment plan for your child and monitor their progress. If you have any questions or concerns regarding your child's condition or treatment, it is important to discuss them with your healthcare provider.",
        "ai_score": 0.9999855160713196,
        "prediction": 1
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "With nephrotic syndrome, the kidneys allow protein to escape into the urine. Different underlying problems can bring on this condition, including kidney damage, inflammation, and disorders affecting the immune system. In Ayurvedic terminology, nephrotic syndrome is described as \"Mutraghata,\" with the condition attributed to an imbalance between the body's three doshas: vata, pitta, and kapha. The Ayurvedic approach focuses on correcting these imbalances and supporting kidney function through herbs, changes in eating habits, and lifestyle adjustments. Herbs commonly used in this approach include Punarnava, Gokshura, Shirish, and Varun. Ayurvedic treatment shouldn't replace conventional medical care. Its use should be alongside standard treatment rather than in place of it. If your child has nephrotic syndrome, work with a qualified healthcare provider to establish the most suitable treatment approach. Whether the condition can be cured completely is a more complicated question. Some people respond well to appropriate treatment, allowing the condition to be managed successfully and the symptoms kept under control. Others continue experiencing problems or have relapses despite receiving treatment. The chances of making a complete recovery and the possibility of the condition returning depend on multiple things. These include what's causing the syndrome in the first place, how extensively the kidneys have been damaged, and how well the person responds to treatment. Keep working with your child's healthcare provider to establish an appropriate treatment plan and track how your child is doing. Discuss any questions or worries about the condition itself or the treatment directly with the provider.",
        "ai_score": 0.9151794910430908,
        "prediction": 1
      }
    ]
  },
  {
    "id": "12604",
    "title": "Q. Why am I having a painful swelling in my upper eyelid?Hello doctor,There is swelling in my left eye upper lid. There is a pain and small pimple from inside at the corner for last two days. Currently, I am using Nevanac and Pataday eye drops.",
    "source": "medicine",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "It is possible that you have an eye infection or an eye irritation. Some common causes of swelling in the upper eyelid include blepharitis, which is an inflammation of the eyelids, or a stye, which is a painful bump on the eyelid caused by an infection of an oil gland. Other possible causes of swelling in the upper eyelid could include an allergic reaction, an injury, or a chalazion, which is a small, painless bump that develops on the eyelid due to a blocked oil gland. It is important to see a doctor or an eye specialist for an accurate diagnosis and appropriate treatment. In the meantime, you can try using a warm compress on your eye to help reduce swelling and discomfort. You should also avoid wearing makeup and contact lenses until the issue has been resolved.",
        "ai_score": 0.999675989151001,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "It is possible that you are experiencing an eye infection or eye irritation. Some typical causes of upper eyelid swelling include blepharitis, which is inflammation of the eyelids, or a stye, which is a painful lump on the eyelid resulting from an infection of an oil gland. Other potential causes of swelling in the upper eyelid may include an allergic reaction, an injury, or a chalazion, which is a small, painless lump that forms on the eyelid because of a blocked oil gland. It is important to consult a doctor or an eye specialist for a precise diagnosis and suitable treatment. Meanwhile, you can try applying a warm compress to your eye to help decrease swelling and discomfort. You should also refrain from wearing makeup and contact lenses until the problem has been resolved.",
        "ai_score": 0.9889170527458191,
        "prediction": 1
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "Your swollen upper eyelid could be the result of irritation or an infection. Blepharitis, a condition involving inflammation of the eyelids, is one common explanation. Another is a stye, which develops when an oil gland becomes infected and produces a painful bump on the eyelid. Allergies and injuries can also lead to upper eyelid swelling. A chalazion is another possibility. Unlike a stye, this small, painless lump forms when an oil gland becomes blocked. Getting your eye examined by a doctor or eye specialist will help establish exactly what's causing the swelling and which treatment is appropriate. Until then, applying a warm compress to the affected eye could ease the discomfort and bring down some of the swelling. I'd also leave off the eye makeup and avoid wearing contact lenses until the problem has cleared up.",
        "ai_score": 0.07361404597759247,
        "prediction": 0
      }
    ]
  },
  {
    "id": "11591",
    "title": "what is a mms message",
    "source": "open_qa",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "MMS stands for Multimedia Messaging Service. It is a type of text messaging that allows users to send and receive messages that include multimedia content, such as images, videos, and audio files. MMS messages are sent and received using a mobile phone or other mobile device that is connected to a wireless network. MMS messages are typically sent through the mobile phone carrier's network, and may be subject to additional charges depending on the user's mobile phone plan. MMS messages are an extension of SMS (Short Message Service) and are sometimes referred to as picture messages or video messages.",
        "ai_score": 0.9992252588272095,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "MMS is short for Multimedia Messaging Service. It is a form of text messaging that enables users to send and receive messages containing multimedia content, such as images, videos, and audio files. MMS messages are transmitted and received using a mobile phone or another mobile device connected to a wireless network. MMS messages are generally sent through the mobile phone carrier's network and may incur additional charges depending on the user's mobile phone plan. MMS messages are an extension of SMS (Short Message Service) and are occasionally called picture messages or video messages.",
        "ai_score": 0.5718231201171875,
        "prediction": 1
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "Short for Multimedia Messaging Service, MMS lets people exchange text messages containing more than just written words. You can include pictures, video clips, and even audio files in an MMS message. Sending or receiving one requires a mobile phone or another mobile device with a wireless network connection. These messages normally travel through your mobile carrier's network. Depending on your phone plan, sending them could cost extra. MMS essentially builds on SMS, which stands for Short Message Service. You'll also hear people call MMS messages picture messages or video messages.",
        "ai_score": 0.0021921086590737104,
        "prediction": 0
      }
    ]
  },
  {
    "id": "11396",
    "title": "how long did the roman empire last",
    "source": "open_qa",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "The Roman Empire was a vast and complex political and social structure that existed for over a thousand years. It was founded in 27 BCE, when the Roman Republic was transformed into a monarchy, and it lasted until 476 CE, when the last Roman emperor was deposed by the Germanic king Odoacer. During this time, the Roman Empire expanded its territory to include much of Europe, Western Asia, and Northern Africa, and it became a major political, economic, and cultural force in the ancient world. The Roman Empire was known for its military might, its system of government, and its many innovations in architecture, engineering, and the arts.",
        "ai_score": 0.9927200675010681,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "The Roman Empire was an extensive and intricate political and social structure that existed for more than a thousand years. It was established in 27 BCE, when the Roman Republic became a monarchy, and continued until 476 CE, when the final Roman emperor was overthrown by the Germanic king Odoacer. Throughout this period, the Roman Empire extended its territory to encompass much of Europe, Western Asia, and Northern Africa, and emerged as a major political, economic, and cultural power in the ancient world. The Roman Empire was renowned for its military strength, its governmental system, and its numerous innovations in architecture, engineering, and the arts.",
        "ai_score": 0.2604154646396637,
        "prediction": 0
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "For more than a thousand years, the Roman Empire existed as an enormous and complicated political and social system. Its beginnings date back to 27 BCE, when Rome shifted from a republic to a monarchy. The empire came to an end in 476 CE after Odoacer, a Germanic king, removed the last Roman emperor from power. Over the course of its existence, Rome extended its reach across large portions of Europe, Northern Africa, and Western Asia. It became one of the ancient world's major centers of political, economic, and cultural influence. Beyond its impressive military strength and system of government, the empire was recognized for its numerous advances in engineering, architecture, and artistic expression.",
        "ai_score": 0.00262909266166389,
        "prediction": 0
      }
    ]
  },
  {
    "id": "11329",
    "title": "what is ratchet from ratchet and clank",
    "source": "open_qa",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "Ratchet is the main character in the Ratchet & Clank video game series. Ratchet is a lombax, a fictional species of humanoid aliens that are known for their mechanical aptitude and physical strength. In the games, Ratchet is a skilled mechanic and engineer who travels through the universe with his robot companion, Clank, as they go on adventures, fight against villains, and try to save the galaxy from danger. Ratchet is known for his resourcefulness and determination, and is always ready to face any challenge that comes his way. He is also equipped with a variety of high-tech gadgets and weapons, which he uses to defeat his enemies and overcome obstacles.",
        "ai_score": 0.9994722008705139,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "Ratchet is the central character in the Ratchet & Clank video game series. Ratchet is a lombax, a fictional species of humanoid aliens known for their mechanical abilities and physical strength. In the games, Ratchet is a talented mechanic and engineer who journeys through the universe with his robot companion, Clank, as they embark on adventures, battle villains, and attempt to save the galaxy from danger. Ratchet is recognized for his resourcefulness and determination, and is always prepared to face any challenge that comes his way. He is also equipped with various high-tech gadgets and weapons, which he uses to defeat his enemies and overcome obstacles.",
        "ai_score": 0.9246496558189392,
        "prediction": 1
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "The Ratchet & Clank video game series follows Ratchet, a member of a fictional humanoid alien species called lombaxes. His species is known for being physically strong and naturally talented with machinery. Ratchet himself is an accomplished engineer and mechanic. Alongside his robotic partner Clank, he journeys across the universe, takes on villains, and embarks on adventures to protect the galaxy from danger. He's determined, resourceful, and willing to tackle whatever challenges stand in his way. He also has an assortment of advanced weapons and gadgets at his disposal, helping him get past obstacles and take down enemies.",
        "ai_score": 0.020545464009046555,
        "prediction": 0
      }
    ]
  },
  {
    "id": "11728",
    "title": "Please explain what is \"Columbia University\"",
    "source": "wiki_csai",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "Columbia University is a private Ivy League research university located in New York City, United States. It was founded in 1754 as King's College by royal charter of King George II of England. It is the oldest institution of higher learning in the state of New York and the fifth oldest in the United States. Columbia is organized into twenty schools, including four undergraduate colleges and sixteen graduate and professional schools. It has a strong focus on research and has been ranked among the top universities in the world for its academic and research programs. The university has produced numerous notable alumni and faculty, including five Founding Fathers of the United States, nine Justices of the Supreme Court, and numerous foreign heads of state. Columbia is known for its distinguished programs in the humanities, social sciences, and natural sciences, as well as its professional schools in business, journalism, law, and engineering. The university also has a strong presence in the arts, with renowned programs in architecture, music, and theater.",
        "ai_score": 0.9993976950645447,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "Columbia University is a private Ivy League research university situated in New York City, United States. It was established in 1754 as King's College by royal charter of King George II of England. It is the oldest institution of higher education in the state of New York and the fifth oldest in the United States. Columbia is structured into twenty schools, including four undergraduate colleges and sixteen graduate and professional schools. It places a strong emphasis on research and has been ranked among the world's leading universities for its academic and research programs. The university has produced many notable alumni and faculty, including five Founding Fathers of the United States, nine Justices of the Supreme Court, and numerous foreign heads of state. Columbia is recognized for its distinguished programs in the humanities, social sciences, and natural sciences, along with its professional schools in business, journalism, law, and engineering. The university also maintains a strong presence in the arts, with acclaimed programs in architecture, music, and theater.",
        "ai_score": 0.989443838596344,
        "prediction": 1
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "Based in New York City in the United States, Columbia University is a private research institution belonging to the Ivy League. Its history dates back to 1754, when England's King George II granted a royal charter establishing King's College. No institution of higher education in New York State is older, and Columbia ranks fifth nationally in terms of age. The university comprises twenty schools, divided into four undergraduate colleges and sixteen graduate and professional schools. Research is central to Columbia's academic identity, and its academic and research programs have earned it a place among the world's leading universities. Its alumni and faculty include a considerable number of prominent figures, among them five American Founding Fathers, nine Supreme Court Justices, and numerous leaders of foreign countries. Columbia has a strong reputation in the natural sciences, humanities, and social sciences. Its professional schools covering journalism, engineering, business, and law are also well known. The arts are another area of strength, particularly its acclaimed architecture, theater, and music programs.",
        "ai_score": 0.6324742436408997,
        "prediction": 1
      }
    ]
  },
  {
    "id": "11682",
    "title": "Please explain what is \"Functional programming\"",
    "source": "wiki_csai",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "Functional programming is a programming paradigm, or a style of building the structure and elements of computer programs, that treats computation as the evaluation of mathematical functions. It is based on the idea of immutability, or the concept that once a piece of data is created, it cannot be changed. In functional programming, functions are first-class citizens, meaning that they can be passed as arguments to other functions, returned as values from other functions, and assigned to variables. Functions in functional programming do not have side effects, meaning that they do not modify the state of the program or produce any observable interactions with the outside world, such as printing to the console or modifying a file on the filesystem. Functional programming languages often use recursive functions, which are functions that call themselves, to perform complex computations. They also typically use higher-order functions, which are functions that take other functions as arguments or return functions as output. Functional programming has its roots in lambda calculus, a formal system developed in the 1930s by mathematician Alonzo Church to study the concept of functions. It has been influential in the design of many programming languages, including Lisp, ML, and Haskell. Functional programming can be contrasted with imperative programming, which is based on the idea of changing the state of the program through the use of statements that perform actions and modify variables. Imperative programming languages include C, C++, and Java.",
        "ai_score": 0.9607455134391785,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "Functional programming is a programming paradigm, or a style of constructing the structure and elements of computer programs, that views computation as the evaluation of mathematical functions. It is founded on the idea of immutability, or the concept that once a piece of data has been created, it cannot be modified. In functional programming, functions are first-class citizens, meaning that they can be supplied as arguments to other functions, returned as values from other functions, and assigned to variables. Functions in functional programming have no side effects, meaning that they do not alter the state of the program or create any observable interactions with the outside world, such as printing to the console or modifying a file on the filesystem. Functional programming languages frequently use recursive functions, which are functions that call themselves, to carry out complex computations. They also commonly use higher-order functions, which are functions that accept other functions as arguments or return functions as output. Functional programming originates from lambda calculus, a formal system created in the 1930s by mathematician Alonzo Church to examine the concept of functions. It has influenced the design of numerous programming languages, including Lisp, ML, and Haskell. Functional programming can be compared with imperative programming, which is founded on the idea of altering the state of the program through statements that carry out actions and modify variables. Imperative programming languages include C, C++, and Java.",
        "ai_score": 0.3261506259441376,
        "prediction": 0
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "Functional programming is a way of organizing and constructing computer programs around the evaluation of mathematical functions. One of its core principles is immutability. Once you've created a piece of data, you can't alter it. Functions also have first-class status in this programming style. You can store them in variables, supply them as arguments to other functions, or return them as results. Functional programming relies on functions that are free of side effects. In other words, they neither change the program's state nor create observable interactions with anything outside it. Writing to a file or printing something to the console would count as those interactions. Recursive functions are commonly used in functional languages to handle complicated computations by calling themselves. Higher-order functions are another common feature. These accept functions as arguments or produce other functions as their output. The mathematical origins of functional programming go back to lambda calculus, a formal system mathematician Alonzo Church developed during the 1930s to investigate functions. Functional programming has shaped the design of numerous languages, among them Haskell, Lisp, and ML. Imperative programming takes a different approach to constructing programs. It revolves around changing program state through statements that carry out actions and alter variables. C, C++, and Java are examples of imperative programming languages.",
        "ai_score": 0.0012363147689029574,
        "prediction": 0
      }
    ]
  },
  {
    "id": "11718",
    "title": "Please explain what is \"Embodied cognition\"",
    "source": "wiki_csai",
    "variants": [
      {
        "level": 0,
        "label": "Original",
        "text": "Embodied cognition is a theory of cognition that emphasizes the role of the body and its physical interactions with the environment in shaping and influencing cognitive processes. According to this perspective, cognition is not purely a mental process that takes place inside the brain, but is instead a product of the dynamic interactions between the brain, body, and environment. The idea of embodied cognition suggests that the body, through its sensory and motor systems, plays a critical role in shaping and constraining our thoughts, perceptions, and actions. For example, research has shown that the way in which we perceive and understand the world is influenced by the way we move and interact with objects. Our body posture, gestures, and movements can also influence our cognitive processes and affect our decision-making and problem-solving abilities. Overall, the theory of embodied cognition highlights the importance of considering the body and its interactions with the environment in our understanding of cognitive processes and the role they play in shaping our thoughts and behaviors.",
        "ai_score": 0.9993779063224792,
        "prediction": 1
      },
      {
        "level": 1,
        "label": "Light",
        "text": "Embodied cognition is a theory of cognition that highlights the role of the body and its physical interactions with the environment in shaping and affecting cognitive processes. From this perspective, cognition is not solely a mental process that occurs inside the brain, but is instead a result of the dynamic interactions between the brain, body, and environment. The concept of embodied cognition suggests that the body, through its sensory and motor systems, plays a crucial role in shaping and limiting our thoughts, perceptions, and actions. For instance, research has demonstrated that how we perceive and understand the world is influenced by how we move and interact with objects. Our body posture, gestures, and movements can also affect our cognitive processes and influence our decision-making and problem-solving abilities. Overall, the theory of embodied cognition emphasizes the importance of taking the body and its interactions with the environment into account in our understanding of cognitive processes and the role they play in shaping our thoughts and behaviors.",
        "ai_score": 0.998877763748169,
        "prediction": 1
      },
      {
        "level": 2,
        "label": "Heavy",
        "text": "The central idea behind embodied cognition is that thinking is shaped by what our bodies do and how they physically engage with our surroundings. Rather than treating cognition as something happening exclusively inside the brain, this theory views it as the result of ongoing interactions among the brain, the body, and the environment. Our sensory and motor systems are particularly significant in this process. They help determine and limit how we think, perceive things, and act. Research, for instance, demonstrates that our movements and interactions with physical objects influence how we experience and make sense of the world. Even things like posture, hand gestures, and other bodily movements can affect cognitive processes. These physical factors can change how we solve problems and make decisions. From the embodied cognition perspective, understanding how people think and behave requires paying attention to the body, its relationship with the surrounding environment, and how those interactions shape cognitive processes.",
        "ai_score": 0.9601460695266724,
        "prediction": 1
      }
    ]
  }
];
