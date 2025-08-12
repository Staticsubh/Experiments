package com.designpatterns.strategy;
import com.designpatterns.strategy.ducks.MallardDuck;
import com.designpatterns.strategy.abstractduck.Duck;

/**
 * A simple Java application to demonstrate the Strategy Design Pattern.
 */
public class Main {

    /**
     * The main entry point for the application.
     * @param args Command line arguments.
     */
    public static void main(String[] args) {
        System.out.println("Strategy Design Pattern Example");
        Duck duck = new MallardDuck();
        duck.performFly();
        duck.performQuack();
        duck.display(); 
    }

}
