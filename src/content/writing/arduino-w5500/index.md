---
title: Working with W5500 on Arduino microcontrollers
summary: A simple TCP test between an Arduino Nano with a W5500 module and a Linux computer.
date: 2024-09-07
updated: 2026-12-24
---

Local Area Network (LAN) is a collection of devices physically connected to each other in a single location such as a home, office, building etc. Ethernet is a robust modern technology which allows us to connect the various devices over LAN and communicate to each other through an Ethernet Cable. In this article, we are going to see how to establish communication between an Arduino microcontroller, which acts as the server, and a Linux computer, which acts as the client.

To establish this communication, we will be performing a simple test using the Transmission Control Protocol (TCP). Whatever we send from the Linux computer is shown on the Arduino’s serial monitor, and the Arduino sends back a confirmation.

For testing, any Arduino-based microcontroller can be used but we will be using an Arduino Nano. By default, Arduino-based microcontrollers do not support Ethernet communication directly, hence, we will be using Wiznet's W5500 Ethernet to SPI module to interface Ethernet with our microcontroller.

## Components Required

1. Arduino Nano Microcontroller x 1
2. Wiznet W5500 Ethernet Module x 1
3. Ethernet Cable (crossover cable preferred) x 1
4. Ubuntu Linux Computer (TCP client) x 1
5. Jumper Cables

## Hardware Setup

| W5500 | ARDUINO |
| ----------- | ----------- |
|  5V    |   5V    |
|  GND   |   GND   |
|  SCK   |   D13   |
|  MISO  |   D12   |
|  MOSI  |   D11   |
|  CS    |   D10   |
|  RST   |   D9    |

Connecting the RST pin is optional, only if you want to reset the W5500 module through code. It is preferred to reset the module before configuring the network parameters for communication.

## Arduino Programming

### Libraries required
We are going to use the following external Ethernet libraries for our program:

1. [Ethernet Generic](https://www.arduino.cc/reference/en/libraries/ethernet_generic/)
2. [Ethernet Client](https://www.arduino.cc/reference/en/libraries/ethernet/ethernetclient/)
3. [Ethernet Server](https://www.arduino.cc/reference/en/libraries/ethernet/ethernetserver/)

Let us start with writing the Arduino Code.

**Step 1: Import the required libraries.**

```cpp
#include <Ethernet_Generic.h>
#include <EthernetClient.h>
#include <EthernetServer.h>
#include <SPI.h>
```

**Step 2: Create a function which sends a confirmation to the Client when a message has been received.**

```cpp
void sendConfirmation(EthernetClient client) {
  // Confirmation message to be sent
  String confirmation = "Message Received\n";

  // Send the confirmation to the client
  client.print(confirmation);

  // Also print the confirmation to the Serial Monitor for debugging
  Serial.print("Sent to client: ");
  Serial.print(confirmation);
}
```

**Step 3: Configure the network parameters for the Host (Arduino).**

```cpp
// Network settings
byte mac[] = { 0xDE, 0xAD, 0xBE, 0xEF, 0xFE, 0xED }; // MAC address which should be unique
IPAddress ip(192, 168, 1, 177); // Set the Arduino IP (Make sure no other device on the network uses this IP address)
EthernetServer server(80);      // Set the server port
```

**Step 4: Setup the parameters for the Serial Monitor, Start the Ethernet and the Server.**

```cpp
void setup() {
  // Start serial communication for debugging
  Serial.begin(9600);

  // Start Ethernet
  Ethernet.begin(mac, ip);

  // Start the server
  server.begin();

  Serial.print("Server is at ");
  Serial.println(Ethernet.localIP());
}
```

**Step 5: Write the loop function which continuously checks for any incoming character if the client is connected and stores all the characters in a string.**

```cpp
void loop() {
  // Listen for incoming clients
  EthernetClient client = server.available();

  if (client) {
    Serial.println("Client connected");
    String message = "";  // Variable to hold the incoming message

    // While the client is connected
    while (client.connected()) {
      if (client.available()) {
        char c = client.read();  // Read the incoming data
        Serial.print(c);         // Print the received data to Serial Monitor
        message += c;            // Append the character to the message

        // Check if the message is complete (e.g., by checking for newline '\n')
        if (c == '\n') {
          // Send confirmation to the client
          sendConfirmation(client);

          // Clear the message variable for the next message
          message = "";
        }
      }
    }

    // Close the connection
    client.stop();
    Serial.println("Client disconnected");
  }
}
```

### Complete code

```cpp
// Author: Utkarsh Anand
/*
Description:-
This code is for communicating between Arduino Nano microcontroller and a TCP client such as an Ubuntu Linux system through an Ethernet LAN connection using a Wiznet W5500 Ethernet to SPI module.
*/

// Include all the required libraries

#include <Ethernet_Generic.h>
#include <EthernetClient.h>
#include <EthernetServer.h>
#include <SPI.h>

// Function prototype
void sendConfirmation(EthernetClient client);

// Network settings
byte mac[] = { 0xDE, 0xAD, 0xBE, 0xEF, 0xFE, 0xED }; // MAC address which should be unique
IPAddress ip(192, 168, 1, 177); // Set the Arduino IP (Make sure no other device on the network uses this IP address)
EthernetServer server(80);      // Set the server port

void setup() {
  // Start serial communication for debugging
  Serial.begin(9600);

  // Start Ethernet
  Ethernet.begin(mac, ip);

  // Start the server
  server.begin();

  Serial.print("Server is at ");
  Serial.println(Ethernet.localIP());
}

void loop() {
  // Listen for incoming clients
  EthernetClient client = server.available();

  if (client) {
    Serial.println("Client connected");

    String message = "";  // Variable to hold the incoming message

    // While the client is connected
    while (client.connected()) {
      if (client.available()) {
        char c = client.read();  // Read the incoming data
        Serial.print(c);         // Print the received data to Serial Monitor
        message += c;            // Append the character to the message

        // Check if the message is complete (e.g., by checking for newline '\n')
        if (c == '\n') {
          // Send confirmation to the client
          sendConfirmation(client);

          // Clear the message variable for the next message
          message = "";
        }
      }
    }

    // Close the connection
    client.stop();
    Serial.println("Client disconnected");
  }
}

void sendConfirmation(EthernetClient client) {
  // Confirmation message to be sent
  String confirmation = "Message Received\n";

  // Send the confirmation to the client
  client.print(confirmation);

  // Also print the confirmation to the Serial Monitor for debugging
  Serial.print("Sent to client: ");
  Serial.print(confirmation);
}

```

## Ubuntu Setup

**Step 1: Ethernet Connection**
1. Ensure that the Ethernet cable is connected between the LAN port of W5500 and Ubuntu System.

**Step 2: Network Configuration**
1. Open a terminal on the Ubuntu System
2. Check your Ethernet interface

```bash
$ ifconfig
```
In my system, the Ethernet interface was called '**enp89s0**'.

3. Assign a static IP to your Ethernet interface.

```bash
$ sudo ifconfig enp89s0 192.168.1.199 netmask 255.255.255.0
```

**Note:** The IP addresses of Ubuntu System and Arduino should be on the same subnet.

**Step 3: Test the connection**
1. Ping the Arduino Nano to ensure the connection is working.
```bash
$ ping 192.168.1.177
```

You should receive replies from the Arduino, confirming the network setup is correct.

**Step 4: Send and Receive Data**
1. You can use **'telnet'** or **'netcat'** to communicate with the Arduino server.
2. Download **'netcat'** using the following command

```bash
$ sudo apt-get install netcat
```
3. Connect to the Arduino using the command ***nc {IP Address of Arduino} {Port}***.
```bash
$ nc 192.168.1.177 80
```
4. Type any text and press Enter. It appears on the Arduino’s serial monitor, and “Message Received” comes back in your terminal.
