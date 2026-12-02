
export type SampleAnswer = {
  text: string;
  label: "human" | "chatgpt";
  target: 0 | 1;
};

export type SampleQuestion = {
  id: number;
  question: string;
  source: string;
  answers: {
    human: SampleAnswer;
    ai: SampleAnswer;
  };
};

export const sampleQuestions: SampleQuestion[] = 
[
  {
    "id": 15840,
    "question": "What is the difference between running your bank card as credit , or running it as debit ? I can not figure out what the difference is . Explain like I'm five.",
    "source": "reddit_eli5",
    "answers": {
      "human": {
        "text": "They use different clearing systems, even though the money in the end comes from the same place ( your checking account ). I'll tell the story, not necessarily in exact order, but the two clearing systems developed separately. Everything I know comes from running a point of sale system for a small independent store and doing some research into how things work. First there were credit cards - BankAmericard, MasterCharge, Diner's Club. You were borrowing money when you used them. The card company paid the merchant, you paid the card company. Banks got into the game by issuing their own cards, branded with the credit card logo. At first it all happened with pieces of paper and voice phone calls. Eventually the system became automated and virtually instant. Somewhere along the way the banks developed a separate system: debits, meaning they debited the money straight from your checking account, instead of crediting the money out of a charge account. A separate but related clearing system was developed, with lower overall fees. Taking the money straight from you account lowered the risk for everyone, and fees are generally lower because of that. But debit cards were set up to also be able to use the original credit clearing system, for stores that weren't set up to do debits. The fees for each type of transaction work differently. Debit fees are often a modest flat fee, plus a rather small percentage. Credit fees are a smaller flat fee, but a larger percentage of the transaction. Reward cards carry an even higher percentage fee... that's how the bank gives you the rewards. At my store, a $ 100 purchase as a debit costs us about $.35, but the same purchase on the same rewards card run as a credit might cost us almost $ 2. You as a customer never see that.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "When you use your bank card to make a purchase, you have two options: you can run the card as credit or you can run it as debit. Here is the difference between the two: Running the card as credit: When you run your card as credit, you are borrowing money from the bank to make the purchase. You will typically have to pay interest on this borrowed money if you don't pay it back right away. This option is similar to using a credit card. Running the card as debit: When you run your card as debit, you are using your own money that is in your bank account to make the purchase. You do not have to pay interest on this money because you are not borrowing it from the bank. This option is similar to using a check or cash. So, the main difference between running your card as credit or debit is whether you are borrowing money from the bank or using your own money to make the purchase.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 12881,
    "question": "URL_0 DDoS issues I 've seen a few times in the past issues on what in regards to DDoS issues and have no idea what to make of it . I 've tried reading through but my vocabulary does n't go that high . Any help ? Thanks ! Please explain like I'm five.",
    "source": "reddit_eli5",
    "answers": {
      "human": {
        "text": "Picture the operator / secretary at a business. There's a specific option in the phone tree for \" Office hours. \" People call up and ask if the business is open. The operator sees that specific phone line ring, picks up, says, \" Yes, we're open. \" and hangs up. Normally, this happens a couple of times an hour. It's an important call. The operator has to answer it. Now, get 10,000 people to all call the company over and over again. > \" Are you open? \" - \" Yes. \" > \" Are you open? \" - \" Yes \" > \" Are you open? \" - \" Yes \" > \" Are you open? \" - \" Yes \" > \" Are you open? \" - \" Yes \" Soon, the operator is doing nothing else but answering the \" Are you open? \" phone. Other people are trying to call. They have important business, but no one can get through because the \" Are you open? \" line won't stop ringing. Same thing with websites. PING requests are simply one computer's way of saying, \" Hey, I'm trying this address. Is there anyone there? \" and waiting for a reply. If you spam the server with enough PING requests, it overloads.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "A DDoS (Distributed Denial of Service) attack is a type of cyberattack where the attacker tries to make a website or online service unavailable by overwhelming it with traffic from multiple sources. Imagine a group of people trying to get into a concert at the same time through a single door. The door is the website or online service, and the people are the traffic. If there are too many people trying to get through the door at the same time, it becomes very difficult for anyone to get in. The same thing happens to a website or online service during a DDoS attack. The traffic coming in becomes so much that the website or online service can't handle it and becomes slow or unavailable.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 5844,
    "question": "Why do businesses have promotions that are FREE and you only pay for shipping ? What do they gain from this ? Is this secretly a scam somehow ? I 'm starting to see this trend all over the place . Explain like I'm five.",
    "source": "reddit_eli5",
    "answers": {
      "human": {
        "text": "1 ) Free samples to attract future business. You ask for SuperSoaper2000 and maybe you'll buy it in the future. Same thing as giving out food samples in the grocery stores. 2 ) It's \" Shipping and handling \" not shipping. And handling is whatever they say it is, which often includes the regular cost of the product. But you still think you got something for'free', even if you paid 10 $ S & H for something you could have got for 3 $ in the store. 2.5 ) Scamming a 3rd party out of commissions - Ebay had to start charging commissions on S & H because people were selling their goods for 1 cent and charging the price of the goods in handling, denying Ebay it's cut. 3 ) Hidden subscriptions. These are borderline scams, but legal so very common. You'll sign up for a cheap delivery of WeightLossMagic and a subscription to purchase WeightLossMagic every month for 20 years regular price,'cancel anytime'. But a lot of people won't read the fine print, or will forget to cancel, or the cancel phone line will keep you on the phone for 2 hours then hang up on you - the latter is illegal but can pay the bills for years before anyone goes to jail. 4 ) Loss leaders for some other kind of profitable lotto. Customer sweepstakes has been doing this 1mil lotto for decades - they send you a mail telling you you'll get entered to a sweepstakes 10 times for every magazine subscription you purchase. Or you can ( legal requirement ) send them a handwritten letter for every entry you want to make to their sweepstakes ( no one has ever won that way, they probably all end up in the trash can ). But of course your chances of winning are minuscule and those magazines are expensive and auto - renew. So, basically, they are all scams. -edit- cleaned it up. I'm lazy so there's a 2.5",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "Businesses offer promotions where you can get a product for free and only pay for shipping as a way to promote their products and get more customers. When a business offers a product for free, it can be a very attractive offer to potential customers, and they may be more likely to make a purchase. The business hopes that by offering the free product, more people will be interested in buying from them, and they will be able to make more sales overall. The shipping fee helps the business cover the cost of actually sending the product to the customer. It's not a scam, but rather a marketing strategy that businesses use to try to attract new customers and increase sales.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 15386,
    "question": "How and why is the perception of time distorted during dreams ? Adding to the question , does the same thing happen when we die ? Explain like I'm five.",
    "source": "reddit_eli5",
    "answers": {
      "human": {
        "text": "When you sleep, different parts of your brain \" shut down \", to different degrees. And what parts of your brain are shut down vs active can vary during the sleep cycle. ( There's also data that suggests this can even happen when you are \" fully awake \". ) Distorted time perception during REM dream states probably occurs because the parts of your brain ( the temporal locus? ) that are responsible for that function are shut down or mostly shut down. There's no data to suggest that you dream at all after you die. Dreaming requires that parts of your brain be active. When you're dead, you're dead. Including your brain.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "During dreams, the perception of time can be distorted because the brain is not processing time in the same way it does when we are awake. When we are awake, our brains use external cues like the movement of the sun and the changing of the seasons to keep track of time. However, when we are dreaming, our brains are not receiving these same external cues, so time can seem to pass differently. As for whether the same thing happens when we die, it's difficult to say because we don't really know what happens to our consciousness after we die. Some people believe that our consciousness continues on after death, while others believe that it ends when the body dies. There isn't really a way to know for sure what happens after we die, so it's not possible to say whether time would be perceived differently in the same way it is during dreams.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 8484,
    "question": "Why have humans not returned to the moon since 1972 ? It seems like , with ever increasing space technology , it should be easier . Why have we not gone back ? Explain like I'm five.",
    "source": "reddit_eli5",
    "answers": {
      "human": {
        "text": "Honestly, from what I've read, it looks like there's nothing really to do there. All the science that can be done, was done.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "Going to the moon is actually very difficult and expensive, even with modern technology. It requires a lot of planning and resources, such as building a special spacecraft and training astronauts. It also involves risks, as space travel can be dangerous. In the late 1960s and early 1970s, the United States sent astronauts to the moon as part of a program called the Apollo missions. These missions were a huge achievement, and they helped us learn a lot about the moon. However, after the last Apollo mission in 1972, humans have not returned to the moon. There are a few reasons for this. One reason is that, after the Apollo missions, the United States and other countries decided to focus on other goals in space exploration, such as building space stations and sending probes to other planets. Another reason is that going to the moon is very expensive, and it can be hard to justify the cost when there are other priorities that need funding. Recently, however, there has been more interest in going back to the moon. Some countries and private companies are planning missions to send humans back to the moon in the next few years. It will be exciting to see what we can learn and discover on our next trip to the moon!",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 22667,
    "question": "How to fill the IRS Offer In Compromise with an underwater asset?",
    "source": "finance",
    "answers": {
      "human": {
        "text": "If you have both consumer debt and IRS debt, you can file Chapter 7 bankruptcy to get rid of all of it. The trick is your taxes have to be at least 3 years old from the due date in order to be considered for bankruptcy. So newer taxes, like 2010 and on, can't be discharged yet (and earlier ones may not be yet, there are rules which toll the time) You'll definitely want to talk to a bankruptcy attorney in your area who focusing on discharge in tax debts. You may be able to kill two birds with one stone. My other concern is are you current? Typically people routinely run up a new debt when trying to settle up on 9old debt. So the OIC route may be a waste of your time. Also, $6000 isn't a lot of money, so there's not a lot of room to negotiate down. It's all how you fill out the 656-OIC. I've seen way to many people not fill it out incorrectly. The IRS has a limited amount of time to collect on a debt, so if there are old taxes, you may be better off getting into CNC status, which it seems like you would qualify for and let the debt expire on your own. That may be another viable solution. Unfortunately, this is really complicated to get the best result. And good tax debt attorneys fees start at the amount of taxes you owe! So that's not really cost effective to hire one.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "An Offer in Compromise (OIC) is a way for taxpayers to settle their tax debt for less than the full amount owed. If you have an underwater asset (an asset that is worth less than the amount you owe on it), you may be able to use it as part of your OIC submission to the Internal Revenue Service (IRS).To use an underwater asset as part of your OIC, you will need to complete Form 656, Offer in Compromise, and submit it to the IRS along with a non-refundable application fee and an initial payment, if required.On Form 656, you will need to provide information about your income, expenses, assets, and liabilities. This will include information about any underwater assets you have. You will need to provide details about the asset, such as its type, value, and any debts associated with it.The IRS will review your OIC submission and determine whether you are eligible for an OIC based on your financial situation and ability to pay. If the IRS determines that you are eligible for an OIC, it may offer you a compromise based on the value of your assets, including any underwater assets.It is important to note that the IRS generally prefers to receive payment in full, and it will only consider an OIC if it determines that it is unlikely that you will be able to pay your tax debt in full. If you have an underwater asset, it may be possible to use it as part of your OIC submission, but the IRS will also consider your other assets and your overall financial situation when making a decision.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 21235,
    "question": "Having a separate bank account for business/investing, but not a “business account?”",
    "source": "finance",
    "answers": {
      "human": {
        "text": "When I was younger I had a problem with Washington Mutual. Someone had deposited a check in to my account then ran my account negative with a \"dupe\" of my debit card. WaMu tied up my account for three months while they investigated because it wasn't simply a debit card fraud issue, this was check fraud (so they claimed). At the time all the money I had in the world was in that account and the ordeal was extremely disruptive to my life. Since the, I never spend on my debit card(s) and I keep more than one checking account to disperse the risk and avoid disruption in the event anything ever happens again. Now one of the accounts contains just enough money (plus a small buffer) to pay my general monthly expenses and the other is my actual checking account. There's no harm in having more than one checking account and if you think it will enhance your finances, do it. Though, there's no reason to get a business account unless you've actually formed a business.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "It is generally a good idea for a business or investor to have a separate bank account for their business or investing activities. This can help to keep personal and business finances separate, which can be important for tax and record-keeping purposes.There are a few different options for setting up a separate bank account for business or investing activities:Business bank account: Many banks offer specialized business bank accounts that are specifically designed for business owners. These accounts may offer features such as checkbook access, online bill pay, and the ability to accept electronic payments.Personal bank account: It is also possible to use a personal bank account for business or investing activities. This can be a good option for small businesses or individual investors who do not have a large volume of transactions. Just be sure to keep good records and track all business or investing income and expenses separately from personal transactions.Investment account: If you are primarily interested in using the account for investing activities, you may want to consider opening a brokerage account. These accounts are designed specifically for buying and selling investments, such as stocks, bonds, and mutual funds.No matter which type of account you choose, it is important to select a financial institution that meets your needs and offers the features and services that you require.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 22615,
    "question": "Calculating the value of an investors inventory",
    "source": "finance",
    "answers": {
      "human": {
        "text": "Is it just -34*4.58= -$155.72 for CCC and -11*0.41= -$4.51 for DDD? Yes it needs to be recorded as negative because at some point in time, the investor will have to spend money to buy these shares [cover the short sell and return the borrowed shares]. Whether the investor made profit or loss will not be reflected as you are only reflecting the current share inventory.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "To calculate the value of an investor's inventory, you will need to determine the number of shares of each stock or investment the investor owns and the current market price of each stock or investment. You can then multiply the number of shares by the market price to determine the value of each stock or investment. Once you have the value of each stock or investment, you can add them together to get the total value of the investor's inventory.For example, let's say an investor owns 100 shares of stock A, which is currently trading at $50 per share, and 50 shares of stock B, which is currently trading at $75 per share. The value of the investor's stock A holdings would be 100 * $50 = $5000, and the value of their stock B holdings would be 50 * $75 = $3750. The total value of the investor's inventory would be $5000 + $3750 = $8750.It's important to note that the value of an investor's inventory can change over time, as the market prices of the stocks and investments they own may fluctuate. It's also important to consider any dividends, interest, or other income earned from the investments, as this can affect the overall value of the investor's portfolio.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 21534,
    "question": "Capital Gains and Tax Brackets",
    "source": "finance",
    "answers": {
      "human": {
        "text": "It will definitely be added to your AGI, but not necessarily bump your ordinary income tax bracket. You will have to use the Capital Gains Computation worksheet (that uses the general Tax Computation Worksheet) to figure out your tax liability. You might also be subject to the AMT. See the instructions to form 1040, line 44 (page 38) and line 45.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "Capital gains are profits that you realize when you sell a capital asset, such as a stock, bond, or real estate, for more than its purchase price. In the United States, capital gains are subject to income tax. The tax rate you will pay on your capital gains depends on your tax bracket and the length of time that you held the asset.For tax year 2021, the tax rates on most long-term capital gains (assets held for more than one year) are as follows:0% for those in the 10% and 15% tax brackets15% for those in the 25%, 28%, 33%, 35%, and 39.6% tax brackets20% for those in the 37% tax bracketFor tax year 2021, the tax rates on most short-term capital gains (assets held for one year or less) are the same as your ordinary income tax rate.It's worth noting that there are some special rules and exceptions that may affect the tax rate on your capital gains, so it's a good idea to consult with a tax professional or refer to the IRS guidelines for more information.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 20776,
    "question": "Does the Fed keeping interest rates low stimulate investment in the stock market and other investments?",
    "source": "finance",
    "answers": {
      "human": {
        "text": "Investopedia has this note where you'd want the contrapositive point: The interest rate, commonly bandied about by the media, has a wide and varied impact upon the economy. When it is raised, the general effect is a lessening of the amount of money in circulation, which works to keep inflation low. It also makes borrowing money more expensive, which affects how consumers and businesses spend their money; this increases expenses for companies, lowering earnings somewhat for those with debt to pay. Finally, it tends to make the stock market a slightly less attractive place to investment. As for evidence, I'd question that anyone could really take out all the other possible economic influences to prove a direct co-relation between the Federal Funds rate and the stock market returns. For example, of the dozens of indices that are stock related, which ones would you want that evidence: Total market, large-cap, small-cap, value stocks, growth stocks, industrials, tech, utilities, REITs, etc. This is without considering other possible investment choices such as direct Real Estate holdings, compared to REITs that is, precious metals and collectibles that could also be used.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "Low interest rates can stimulate investment in the stock market and other investments by making it cheaper for businesses to borrow money. This can encourage companies to invest in new projects and expand their operations, which can lead to increased profits and higher stock prices. Low interest rates can also make other investments, such as bonds, less attractive relative to stocks, which can encourage investors to put more money into the stock market.However, it's important to note that the relationship between interest rates and the stock market is complex and can vary over time. Factors such as economic growth, corporate earnings, and investor sentiment can also have a significant impact on the stock market. In addition, low interest rates alone do not guarantee increased investment or higher stock prices.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 24314,
    "question": "What to do as my daughter is vomiting the medicines?Hi DoctorMy daughter is 3 yrs old. she is having cold & cough for past 3 days. From last night she is vomiting. Here doctor prescribed her today with Amoxylin and a cough syrup. I gave her a dose , due to cough she again vomited, I am bit worried because she is taking the medicines out. Please let me know what to do next. Thanks.",
    "source": "medicine",
    "answers": {
      "human": {
        "text": "Hi dear Welcome to the HCM,acidity is the cause for such vomitings. give her some thing to eat.Antiemetics like ondensetron can be given about 5 ml. this will take care of this problem,Hope the query is answered.Thanks",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "I'm sorry to hear that your daughter is not feeling well and that she is vomiting the medicine. It's important to try to give her the prescribed medicine as directed, as it can help her get better faster. Here are a few things you can try: Give the medicine with food: Try giving your daughter the medicine with a small snack or meal to see if that helps her keep it down. Use a different form of the medicine: If the medicine is available in a different form (such as a liquid or chewable tablet), you can try giving it to her in that form. Give smaller doses more frequently: Instead of giving your daughter the full dose all at once, try giving her smaller doses more frequently throughout the day. This may be easier for her to tolerate and may help her keep the medicine down. Consult with your doctor: If your daughter continues to vomit the medicine or if you are concerned about her condition, it's important to consult with your doctor. They may be able to suggest a different medication or dosage, or they may need to see your daughter in person to determine the best course of treatment. I hope these suggestions are helpful. It's always important to follow your doctor's recommendations and to seek medical advice if you have any concerns about your daughter's health.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 23551,
    "question": "Suggest medication for autismMy son is 4 years old, 50 pounds and was diagnosed with Autism in January 2001. We have taken him off of dairy over the last week and swithced him to rice milk. Around this same time we noticed pink circles around both of his eyes. The only known food allergies he has are to some tree nuts (all except for almonds and Brazil nuts). We do not let him eat any kind of nuts, even those he is not allergic to.",
    "source": "medicine",
    "answers": {
      "human": {
        "text": "Hello and Welcome to'Ask A Doctor'service.I have reviewed your query and here is my advice.As such there is no restriction of any food in kids with autism unless he is allergic, but a good healthy food definitely improves his health. But a child requires interventional program in fact American Academy of Pediatrics recommends at least 25 hours of therapy per week with parental training.Hope I have answered your query. Let me know if I can assist you further.Regards,Dr. Shivtej N",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "I'm sorry, but it is not appropriate or within my capabilities to suggest specific medications for individual medical conditions. It is important to consult with a healthcare professional, such as a physician or a licensed therapist, to determine the best treatment options for your son's autism. They will be able to review your son's medical history, assess his current symptoms, and make recommendations based on his specific needs. It is also important to note that dietary changes, such as eliminating dairy or switching to rice milk, may not necessarily have an impact on autism symptoms. It is always important to consult with a healthcare professional before making any significant changes to your child's diet. It is also worth mentioning that the presence of pink circles around the eyes (periorbital edema) can be a sign of an allergic reaction or other medical condition. It is important to consult with a healthcare professional to determine the cause of the periorbital edema and to determine the appropriate treatment.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 23434,
    "question": "I GET UP THERE IS BLOOD IN MY SPIT BUT ONCE I AM UP MY SPIT IS CLEAR.AFTER I LAY DOWN FOR A WHILE WHEN I GET UP THERE IS BLOOD IN MY SPIT BUT ONCE IAM UP MY SPIT IS CLEAR I NORMALLY SEE IT IN THE MORNING.",
    "source": "medicine",
    "answers": {
      "human": {
        "text": "Hi, It seems that blood is coming from your teeth or ulcer in the mouth or congested nose due to infection. You go for dental check up,ENT check up and x ray chest to rule out some pathology in the lungs.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "It's important to note that any time you see blood in your spit (also known as sputum or phlegm), it's important to speak with a healthcare professional. This is especially true if the blood is present consistently or if you have other symptoms, such as chest pain or difficulty breathing. There are several potential causes of blood in the spit, including: Infections: A respiratory infection, such as pneumonia or bronchitis, can cause blood to appear in the spit. Chronic obstructive pulmonary disease (COPD): COPD, which includes conditions such as chronic bronchitis and emphysema, can cause blood to appear in the spit. Asthma: Severe asthma attacks can sometimes cause blood to appear in the spit. Pulmonary embolism: A pulmonary embolism is a blockage in one of the arteries in the lung, which can cause blood to appear in the spit. Lung cancer: Lung cancer can sometimes cause blood to appear in the spit. It's important to speak with a healthcare professional to determine the cause of the blood in your spit and receive appropriate treatment. They may recommend tests, such as a chest x-ray or a sputum test, to help identify the cause of the bleeding.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 23964,
    "question": "How to rid of hypertension?Nearly four months ago I developed a bad dose of flu. Since then I have not been able to smell or taste anything. I cannot take decongestant tablets because I have hypertension. Could this be permanent or is there still a low grade infection present which might benefit from antibiotics",
    "source": "medicine",
    "answers": {
      "human": {
        "text": "Hello!Welcome and thank you for asking on HCM!Your symptoms seem to be related to loss of smell. This is a common complication of flue infection, caused by the dysfunction of smell receptor cells.The lack of taste, may be related to the smell dysfunction (smelling plays a big role in the taste of food). Another diagnosis to consider would be chronic sinus infection. A sinus X ray study would help to exclude that. This may be just a temporary dysfunction. I would recommend you to consult with a neurologist for a careful physical exam. Some vitamins would be helpful. Best wishes, Dr. Iliri",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "It is possible that your loss of smell and taste could be related to the flu or a low grade infection, and it is also possible that it could be a temporary or permanent side effect of your hypertension medication. It is important to discuss your symptoms with a healthcare provider to determine the cause and determine the best course of treatment. In the meantime, there are several lifestyle changes that can help to control hypertension, including: Eating a healthy diet that is low in sodium and rich in fruits, vegetables, and whole grains. Getting regular exercise, such as walking or cycling, for at least 30 minutes per day. Maintaining a healthy weight. Avoiding tobacco products and limiting alcohol consumption. Reducing stress through relaxation techniques such as deep breathing, meditation, or yoga. Getting enough sleep, which is typically 7-9 hours per night for adults. It is also important to take any prescribed medications as directed by your healthcare provider.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 24136,
    "question": "Can I be allergic to staph that causes impetigo?I find a link between impetigo flare-up on my scalp (puffy beneath skin with some flare-up s resulting in runny puss) and astham flare up, Is is possible to be allergic to the bacterium stap that causes the impetigo. ? I have also been treated for staph that becamse systemic in the past?",
    "source": "medicine",
    "answers": {
      "human": {
        "text": "Hi,Thanks for asking.It seems from the history that you are having impetigo on the scalp.Based on your query, my opinion is as follows.1. Impetigo is bacterial infection of the skin and it can affect the skin of the scalp.2. It is caused by the infection of the bacteria and one of the common bacteria associated with this is Staphylococci.3. This requires treatment by the use of antibiotics and anti-inflammatory drugs.Hence you need to consult your doctor for evaluation and treatment.Hope it helps.Any further queries, happy to help again.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "It is possible to be allergic to the bacterium Staphylococcus aureus, which can cause impetigo and other infections. Allergies to bacteria are less common than allergies to other substances, such as pollen or food, but they can still occur. In some cases, an allergic reaction to a bacterial infection can cause asthma symptoms to worsen. If you have a history of impetigo and asthma, it would be a good idea to speak with a healthcare professional about your symptoms and any potential link between the two conditions. They can evaluate your medical history and perform any necessary tests to determine the cause of your symptoms and the most appropriate course of treatment. In the meantime, it is important to practice good hygiene to prevent the spread of infection and to follow your healthcare professional's recommendations for managing your asthma. This may include taking prescribed medications, avoiding triggers that can worsen your symptoms, and following a healthy lifestyle.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 17249,
    "question": "what are arizona's symbols",
    "source": "open_qa",
    "answers": {
      "human": {
        "text": "The newest adopted symbol of Arizona is the Colt Single Action Army in 2011.Arizona became the second state to adopt a \"state firearm\" after Utah adopted the Browning M1911.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "Arizona has a number of official state symbols, which are chosen by the state legislature to represent the state's history, culture, and natural resources. Here is a list of some of Arizona's official state symbols:\\n\\nState bird: Cactus wren\\nState flower: Saguaro blossom\\nState tree: Palo verde\\nState mammal: Ring-tailed cat\\nState fish: Apache trout\\nState reptile: Arizona ridge-nosed rattlesnake\\nState fossil: Petrified wood\\nState gemstone: Turquoise\\nState neckware: Bola tie\\nState motto: Ditat Deus (God enriches)\\nThese symbols are intended to reflect the unique characteristics of Arizona and to promote pride in the state.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 17395,
    "question": "who made hubble telescope",
    "source": "open_qa",
    "answers": {
      "human": {
        "text": "The HST was built by the United States space agency NASA, with contributions from the European Space Agency, and is operated by the Space Telescope Science Institute.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "The Hubble Space Telescope was a collaboration between NASA and the European Space Agency (ESA). It was designed and built by NASA, with significant contributions from the ESA and a number of other international partners. The telescope was named after the American astronomer Edwin Hubble, who made significant contributions to our understanding of the universe and its expansion. The telescope was launched into orbit in 1990 and has since made numerous discoveries and captured stunning images of distant objects in the universe, including galaxies, stars, and planetary systems.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 18002,
    "question": "WHAT COUNTRY IS MEXICO IN",
    "source": "open_qa",
    "answers": {
      "human": {
        "text": "Mexico (;; ), officially the United Mexican States (), is a federal constitutional republic in North America.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "Mexico is a country located in North America, bordered by the United States to the north, Belize and Guatemala to the southeast, the Pacific Ocean to the west, and the Gulf of Mexico and Caribbean Sea to the east. It is the 13th-largest country in the world by land area and the 11th-most populous country, with a population of over 128 million people. The capital of Mexico is Mexico City.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 17282,
    "question": "how many people live in atlanta georgia",
    "source": "open_qa",
    "answers": {
      "human": {
        "text": "Atlanta (, stressed, locally ) is the capital of and the most populous city in the U.S. state of Georgia, with an estimated 2011 population of 432,427.Atlanta is the cultural and economic center of the Atlanta metropolitan area, home to 5,457,831 people and the ninth largest metropolitan area in the United States.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "As of 2021, the population of Atlanta, Georgia is estimated to be around 498,000 people. This number is constantly changing as the city continues to grow and develop. Atlanta is the largest city in Georgia and is home to a diverse and vibrant community. It is known for its rich history, cultural attractions, and business opportunities, which have attracted people from all over the world to live, work, and visit.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 17518,
    "question": "what is Polyester in packaging PET",
    "source": "open_qa",
    "answers": {
      "human": {
        "text": "Polyethylene terephthalate (sometimes written poly(ethylene terephthalate)), commonly abbreviated PET, PETE, or the obsolete PETP or PET-P, is a thermoplastic polymer resin of the polyester family and is used in synthetic fibers; beverage, food and other liquid containers; thermoforming applications; and engineering resins often in combination with glass fiber.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "Polyester, also known as PET (polyethylene terephthalate), is a type of polymer that is commonly used in the production of packaging materials, such as bottles, containers, and films. It is a strong, durable, and lightweight material that is resistant to moisture, chemicals, and UV radiation.\\n\\nPolyester is a synthetic material made from petroleum-based feedstocks. It is formed by the polymerization of ethylene glycol and terephthalic acid, which are combined to form the polymer called PET.\\n\\nPolyester packaging materials are widely used in the food and beverage industry, as they are able to maintain the quality and freshness of the contents while also providing a barrier to prevent contamination. They are also used in the pharmaceutical, cosmetics, and personal care industries, due to their ability to protect the products from exposure to light, moisture, and other environmental factors.\\n\\nIn addition to its practical uses, polyester is also a popular choice for packaging materials due to its environmental benefits. It is a fully recyclable material that can be reused and repurposed, which helps to reduce waste and conserve resources.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 18453,
    "question": "Please explain what is \"Radial basis network\"",
    "source": "wiki_csai",
    "answers": {
      "human": {
        "text": "In the field of mathematical modeling, a radial basis function network is an artificial neural network that uses radial basis functions as activation functions. The output of the network is a linear combination of radial basis functions of the inputs and neuron parameters. Radial basis function networks have many uses, including function approximation, time series prediction, classification, and system control. They were first formulated in a 1988 paper by Broomhead and Lowe, both researchers at the Royal Signals and Radar Establishment.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "A radial basis network (RBF network) is a type of artificial neural network that uses radial basis functions (RBFs) as the activation function. RBFs are functions that have a center and a width, and the output of the function is determined by the distance of the input from the center. RBFs are typically used in the hidden layer of an RBF network, and the output layer consists of a linear combination of the outputs of the hidden layer. RBF networks are useful for approximating functions and mapping input data to output data. They are particularly well-suited for classification tasks, where the goal is to assign an input to one of a finite number of classes. RBF networks can also be used for regression tasks, where the goal is to predict a continuous output value given an input. RBF networks have several advantages, including their ability to handle complex, nonlinear relationships between input and output data, and their ability to generalize well to unseen data. However, they can be sensitive to the choice of the widths of the RBFs and the initial values of the weights, and they can be computationally expensive to train.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 19030,
    "question": "Please explain what is \"Vulnerability (computing)\"",
    "source": "wiki_csai",
    "answers": {
      "human": {
        "text": "Vulnerabilities are flaws in a computer system that weaken the overall security of the device/system. Vulnerabilities can be weaknesses in either the hardware itself, or the software that runs on the hardware. Vulnerabilities can be exploited by a threat actor, such as an attacker, to cross privilege boundaries (i.e. perform unauthorized actions) within a computer system. To exploit a vulnerability, an attacker must have at least one applicable tool or technique that can connect to a system weakness. In this frame, vulnerabilities are also known as the attack surface. Vulnerability management is a cyclical practice that varies in theory but contains common processes which include: discover all assets, prioritize assets, assess or perform a complete vulnerability scan, report on results, remediate vulnerabilities, verify remediation - repeat. This practice generally refers to software vulnerabilities in computing systems. Agile vulnerability management refers preventing attacks by identifying all vulnerabilities as quickly as possible. A security risk is often incorrectly classified as a vulnerability. The use of vulnerability with the same meaning of risk can lead to confusion. The risk is the potential of a significant impact resulting from the exploit of a vulnerability. Then there are vulnerabilities without risk: for example when the affected asset has no value. A vulnerability with one or more known instances of working and fully implemented attacks is classified as an exploitable vulnerability—a vulnerability for which an exploit exists. The window of vulnerability is the time from when the security hole was introduced or manifested in deployed software, to when access was removed, a security fix was available/deployed, or the attacker was disabled—see zero-day attack. Security bug (security defect) is a narrower concept. There are vulnerabilities that are not related to software: hardware, site, personnel vulnerabilities are examples of vulnerabilities that are not software security bugs. Constructs in programming languages that are difficult to use properly can manifest large numbers of vulnerabilities.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "In the context of computer systems, a vulnerability is a weakness that can be exploited by an attacker to gain unauthorized access to or perform malicious actions on a computer system. Vulnerabilities can exist in various parts of a computer system, such as in the operating system, in application software, in network protocols, or in the hardware itself. Vulnerabilities can be exploited by attackers using various methods, such as by sending malicious inputs to a system, by manipulating configuration settings, or by exploiting design flaws. Vulnerabilities can also be exploited through social engineering techniques, such as phishing or pretexting, where an attacker tricks a user into divulging sensitive information or into performing actions that allow the attacker to gain access to the system. It is important for organizations to identify and address vulnerabilities in their systems, as they can be used by attackers to gain unauthorized access, steal sensitive data, disrupt services, or damage systems. To address vulnerabilities, organizations can use various techniques, such as patching, hardening, and secure coding practices.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 18850,
    "question": "Please explain what is \"Human visual system\"",
    "source": "wiki_csai",
    "answers": {
      "human": {
        "text": "The visual system comprises the sensory organ (the eye) and parts of the central nervous system (the retina containing photoreceptor cells, the optic nerve, the optic tract and the visual cortex) which gives organisms the sense of sight (the ability to detect and process visible light) as well as enabling the formation of several non-image photo response functions. It detects and interprets information from the optical spectrum perceptible to that species to \"build a representation\" of the surrounding environment. The visual system carries out a number of complex tasks, including the reception of light and the formation of monocular neural representations, colour vision, the neural mechanisms underlying stereopsis and assessment of distances to and between objects, the identification of a particular object of interest, motion perception, the analysis and integration of visual information, pattern recognition, accurate motor coordination under visual guidance, and more. The neuropsychological side of visual information processing is known as visual perception, an abnormality of which is called visual impairment, and a complete absence of which is called blindness. Non-image forming visual functions, independent of visual perception, include (among others) the pupillary light reflex and circadian photoentrainment. This article mostly describes the visual system of mammals, humans in particular, although other animals have similar visual systems (see bird vision, vision in fish, mollusc eye, and reptile vision).",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "The human visual system is the part of the human nervous system that allows us to see. It is responsible for processing the information that we receive through our eyes and turning it into images that we can understand. The visual system begins with the eyes, which are the primary organs of vision. The eyes contain light-sensitive cells called rods and cones that detect light and color. When light enters the eye, it passes through the cornea and the pupil, which controls the amount of light that enters the eye. The light then passes through the lens, which focuses it onto the retina at the back of the eye. The retina is a thin layer of tissue that lines the back of the eye and contains millions of photoreceptor cells. These cells, called rods and cones, convert the light that they receive into electrical signals. These signals are then sent through the optic nerve to the brain, where they are interpreted as images. The visual system also includes the brain, which is responsible for processing and interpreting the information that is received from the eyes. The brain receives input from the eyes and processes it in the occipital lobe, which is the part of the brain that is responsible for vision. The brain then uses this information to create a visual image that we can understand. Overall, the human visual system is a complex and highly integrated system that allows us to see and interpret the world around us.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 18641,
    "question": "Please explain what is \"Tensor processing unit\"",
    "source": "wiki_csai",
    "answers": {
      "human": {
        "text": "Tensor Processing Unit (TPU) is an AI accelerator application-specific integrated circuit (ASIC) developed by Google for neural network machine learning, using Google's own TensorFlow software. Google began using TPUs internally in 2015, and in 2018 made them available for third party use, both as part of its cloud infrastructure and by offering a smaller version of the chip for sale.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "A Tensor Processing Unit (TPU) is a custom accelerator designed specifically to speed up machine learning workloads. TPUs are designed to perform matrix operations efficiently, which makes them well-suited for accelerating tasks such as training deep neural networks. TPUs are designed to work in conjunction with Google's TensorFlow machine learning framework. They can be used to perform a variety of machine learning tasks, including training deep neural networks, making predictions using trained models, and performing other machine learning-related operations. TPUs are available in a variety of configurations, including standalone devices that can be used in data centers and cloud environments, as well as small form factor devices that can be used in mobile devices and other embedded systems. They are highly efficient and can provide significant performance improvements over traditional CPUs and GPUs for machine learning workloads.",
        "label": "chatgpt",
        "target": 1
      }
    }
  },
  {
    "id": 18568,
    "question": "Please explain what is \"Deep reinforcement learning\"",
    "source": "wiki_csai",
    "answers": {
      "human": {
        "text": "Deep reinforcement learning (deep RL) is a subfield of machine learning that combines reinforcement learning (RL) and deep learning. RL considers the problem of a computational agent learning to make decisions by trial and error. Deep RL incorporates deep learning into the solution, allowing agents to make decisions from unstructured input data without manual engineering of the state space. Deep RL algorithms are able to take in very large inputs (e.g. every pixel rendered to the screen in a video game) and decide what actions to perform to optimize an objective (e.g. maximizing the game score). Deep reinforcement learning has been used for a diverse set of applications including but not limited to robotics, video games, natural language processing, computer vision, education, transportation, finance and healthcare.",
        "label": "human",
        "target": 0
      },
      "ai": {
        "text": "Deep reinforcement learning is a subfield of machine learning that combines reinforcement learning with deep learning. Reinforcement learning is a type of learning algorithm in which an agent learns to interact with its environment in order to maximize a reward. The agent receives feedback in the form of rewards or punishments for its actions, and it uses this feedback to adjust its behavior in order to maximize the cumulative reward. Deep learning is a type of machine learning that uses artificial neural networks to learn from data. These neural networks are composed of multiple layers of interconnected nodes, and they are able to learn complex patterns and relationships in the data by adjusting the weights and biases of the connections between the nodes. Deep reinforcement learning combines these two approaches by using deep neural networks as function approximators in reinforcement learning algorithms. This allows the agent to learn more complex behaviors and to make more intelligent decisions based on its observations of the environment. Deep reinforcement learning has been applied to a wide range of tasks, including playing games, controlling robots, and optimizing resource allocation in complex systems.",
        "label": "chatgpt",
        "target": 1
      }
    }
  }
];
